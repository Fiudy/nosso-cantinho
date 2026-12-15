'use client';

import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, runTransaction, serverTimestamp, setDoc, Timestamp, updateDoc, where } from 'firebase/firestore';
import { getFirebaseServices } from './firebase';

export type Space = {id:string;owner:string;partner:string|null;inviteCode:string};
export const shoppingCategories = ['Hortifruti','Proteínas','Grãos','Outros'] as const;
export type Category = (typeof shoppingCategories)[number];
export type ShoppingItem = {id:string;name:string;quantity:string;category:Category;checked:boolean};
export type Meal = {day:string;slot:'almoco'|'jantar';recipe:string};

function db() {
  const instance = getFirebaseServices()?.db;
  if (!instance) throw new Error('Firebase indisponível.');
  return instance;
}
function randomCode() {
  return [...crypto.getRandomValues(new Uint8Array(16))].map((byte)=>byte.toString(16).padStart(2,'0')).join('');
}
export async function createSpace(uid:string) {
  const store=db(), id=randomCode(), code=randomCode();
  return runTransaction(store,async(tx)=>{
    const own=doc(store,'memberships',uid);
    if ((await tx.get(own)).exists()) throw new Error('Sua conta já está conectada a um espaço.');
    tx.set(doc(store,'spaces',id),{owner:uid,partner:null,inviteCode:code,createdAt:serverTimestamp()});
    tx.set(own,{spaceId:id});
    tx.set(doc(store,'invites',code),{spaceId:id,owner:uid,expiresAt:Timestamp.fromMillis(Date.now()+86400000)});
  });
}
export async function acceptInvite(uid:string,raw:string) {
  const store=db(), code=raw.trim().toLowerCase();
  if (!/^[a-f0-9]{32}$/.test(code)) throw new Error('Confira o código de convite.');
  try {
    await runTransaction(store,async(tx)=>{
      const own=doc(store,'memberships',uid), invitation=doc(store,'invites',code);
      if ((await tx.get(own)).exists()) throw new Error('Conta já conectada.');
      const invite=(await tx.get(invitation)).data();
      if (!invite || invite.owner===uid || typeof invite.spaceId!=='string') throw new Error('Convite inválido.');
      tx.update(doc(store,'spaces',invite.spaceId),{partner:uid});
      tx.set(own,{spaceId:invite.spaceId});
      tx.delete(invitation);
    });
  } catch {
    throw new Error('Convite inválido, vencido ou já usado. Confirme o código com a outra pessoa.');
  }
}
export function watchSpace(uid:string, change:(value:Space|null)=>void, fail:()=>void) {
  const d=db();
  let stopSpace:(()=>void)|undefined;
  const stopMembership=onSnapshot(doc(d,'memberships',uid), (entry)=>{
    stopSpace?.();
    const id=entry.data()?.spaceId;
    if (typeof id!=='string') {change(null);return;}
    stopSpace=onSnapshot(doc(d,'spaces',id),(snapshot)=>{
      const values=snapshot.data();
      change(values ? {id,owner:values.owner,partner:values.partner,inviteCode:values.inviteCode} : null);
    },fail);
  },fail);
  return ()=> {stopMembership();stopSpace?.();};
}
export function watchShopping(spaceId:string,change:(rows:ShoppingItem[])=>void,fail:()=>void,confirmedOnly=false) {
  return onSnapshot(query(collection(db(),'spaces',spaceId,'shopping'),orderBy('createdAt')),{includeMetadataChanges:confirmedOnly},(result)=>{
    if (confirmedOnly && result.metadata.hasPendingWrites) return;
    change(result.docs.map(row=>({...row.data(),id:row.id} as ShoppingItem)));
  },fail);
}
export async function addShopping(spaceId:string,uid:string, entry:Pick<ShoppingItem,'name'|'quantity'|'category'>) {
  await addDoc(collection(db(),'spaces',spaceId,'shopping'),{...entry,checked:false,creator:uid,createdAt:serverTimestamp()});
}
export async function changeShopping(spaceId:string,id:string,checked:boolean) {
  await updateDoc(doc(db(),'spaces',spaceId,'shopping',id),{checked});
}
export async function removeShopping(spaceId:string,id:string) {
  await deleteDoc(doc(db(),'spaces',spaceId,'shopping',id));
}
export function watchMeals(spaceId:string,start:string,end:string,change:(values:Meal[])=>void,fail:()=>void) {
  return onSnapshot(query(collection(db(),'spaces',spaceId,'meals'),where('day','>=',start),where('day','<=',end)),(result)=>change(result.docs.map(row=>row.data() as Meal)),fail);
}
export async function saveMeal(spaceId:string,meal:Meal) {
  await setDoc(doc(db(),'spaces',spaceId,'meals',meal.day+'_'+meal.slot),meal);
}
export async function deleteMeal(spaceId:string,day:string,slot:Meal['slot']) {
  await deleteDoc(doc(db(),'spaces',spaceId,'meals',day+'_'+slot));
}


function sharedWaterRef(spaceId: string, uid: string, start: Date) {
  return doc(db(), 'spaces', spaceId, 'hydrationDays', String(start.getTime()), 'totals', uid);
}
export function watchSharedWater(
  spaceId: string, uid: string, start: Date, receive: (total: number | null) => void, fail: () => void,
) {
  return onSnapshot(sharedWaterRef(spaceId, uid, start), {includeMetadataChanges: true}, snapshot => {
    if (snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
    const amount = snapshot.data()?.totalMl;
    receive(Number.isInteger(amount) && amount >= 0 ? amount : null);
  }, fail);
}
export async function shareDailyWater(spaceId: string, uid: string, start: Date, totalMl: number) {
  await setDoc(sharedWaterRef(spaceId, uid, start), {dayStart: Timestamp.fromDate(start), totalMl});
}
