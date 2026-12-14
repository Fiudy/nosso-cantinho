'use client';

import { addDoc, collection, deleteDoc, doc, getDoc, getDocFromServer, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp, setDoc, Timestamp, updateDoc, where } from 'firebase/firestore';
import { getFirebaseServices, useFirebaseBackend } from './firebase';
import { createClient } from '@/lib/supabase';
import { validHydrationSetup, type HydrationSetup } from '@/lib/hydration-setup';

export type WaterLog = {id:string; consumed_at:string; amount_ml:number};
export type FoodPreferences = {dietary_style:string | null; allergies:string[]; preferred_ingredients:string[]};
const defaultFood: FoodPreferences = {dietary_style:null,allergies:[],preferred_ingredients:[]};

function db() {
  const d = getFirebaseServices()?.db;
  if (!d) throw new Error('Firebase não configurado.');
  return d;
}
function supabase() {
  const client = createClient();
  if (!client) throw new Error('Backend não configurado.');
  return client;
}
export async function readWaterLogs(uid:string, start:Date, end:Date): Promise<WaterLog[]> {
  if (useFirebaseBackend) {
    const records = await getDocs(query(collection(db(),'users',uid,'water'),where('consumedAt','>=',Timestamp.fromDate(start)),where('consumedAt','<',Timestamp.fromDate(end)),orderBy('consumedAt','desc'),limit(500)));
    return records.docs.flatMap((entry) => {
      const { amountMl,consumedAt } = entry.data();
      return typeof amountMl === 'number' && consumedAt instanceof Timestamp ? [{id:entry.id,consumed_at:consumedAt.toDate().toISOString(),amount_ml:amountMl}] : [];
    });
  }
  const {data,error} = await supabase().from('water_logs').select('id,consumed_at,amount_ml').eq('user_id',uid).gte('consumed_at',start.toISOString()).lt('consumed_at',end.toISOString()).order('consumed_at',{ascending:false}).limit(500);
  if (error) throw error;
  return data ?? [];
}
export function watchDailyWaterTotal(uid: string, start: Date, end: Date, receive: (total: number) => void, fail: () => void) {
  return onSnapshot(query(
    collection(db(), 'users', uid, 'water'),
    where('consumedAt', '>=', Timestamp.fromDate(start)),
    where('consumedAt', '<', Timestamp.fromDate(end)),
    orderBy('consumedAt', 'desc'),
    limit(500),
  ), {includeMetadataChanges: true}, snapshot => {
    if (snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
    receive(snapshot.docs.reduce((sum, entry) => {
      const amount = entry.data().amountMl;
      return Number.isInteger(amount) && amount >= 30 && amount <= 2000 ? sum + amount : sum;
    }, 0));
  }, fail);
}
export async function readHydrationGoal(uid:string) {
  if (useFirebaseBackend) {
    const snap = await getDoc(doc(db(),'users',uid,'settings','hydration'));
    const n: unknown = snap.data()?.goalMl;
    return typeof n === 'number' && n >= 250 && n <= 8000 ? n : 2300;
  }
  const {data,error} = await supabase().from('hydration_goals').select('daily_goal_ml').eq('user_id',uid).maybeSingle();
  if (error) throw error;
  return data?.daily_goal_ml ?? 2300;
}
export async function storeHydrationGoal(uid:string, goalMl:number) {
  if (useFirebaseBackend) {
    await setDoc(doc(db(),'users',uid,'settings','hydration'),{goalMl},{merge:true});
    return;
  }
  const {error} = await supabase().from('hydration_goals').upsert({user_id:uid,daily_goal_ml:goalMl,updated_at:new Date().toISOString()});
  if (error) throw error;
}
export async function recordWater(uid:string, amountMl:number) {
  if (useFirebaseBackend) {
    await addDoc(collection(db(),'users',uid,'water'),{amountMl,consumedAt:serverTimestamp()});
    return;
  }
  const {error} = await supabase().from('water_logs').insert({user_id:uid,amount_ml:amountMl});
  if (error) throw error;
}
export async function readFoodPreferences(uid:string): Promise<FoodPreferences> {
  if (useFirebaseBackend) {
    const snap = await getDoc(doc(db(),'users',uid,'settings','food'));
    return {...defaultFood,...snap.data()};
  }
  const {data,error} = await supabase().from('food_preferences').select('dietary_style,allergies,preferred_ingredients').eq('user_id',uid).maybeSingle();
  if (error) throw error;
  return data ?? defaultFood;
}
export async function storeFoodPreference(uid:string, key:keyof FoodPreferences, value:string | string[] | null):Promise<FoodPreferences> {
  if (useFirebaseBackend) {
    await setDoc(doc(db(),'users',uid,'settings','food'),{[key]:value},{merge:true});
    return readFoodPreferences(uid);
  }
  const {data,error} = await supabase().from('food_preferences').upsert({user_id:uid,[key]:value,updated_at:new Date().toISOString()}).select('dietary_style,allergies,preferred_ingredients').single();
  if (error) throw error;
  return data;
}

export async function editWaterLog(uid:string, id:string, amountMl:number | null) {
  if (amountMl !== null && (!Number.isInteger(amountMl) || amountMl < 30 || amountMl > 2000)) throw new Error('Volume inválido.');
  if (useFirebaseBackend) {
    const entry = doc(db(),'users',uid,'water',id);
    if (amountMl === null) await deleteDoc(entry);
    else await updateDoc(entry,{amountMl});
    return;
  }
  const logs = supabase().from('water_logs');
  const {error} = await (amountMl === null ? logs.delete() : logs.update({amount_ml:amountMl})).eq('user_id',uid).eq('id',id);
  if (error) throw error;
}

export async function readFavorites(uid:string): Promise<string[]> {
  const snapshot = await getDocs(collection(db(),'users',uid,'favorites'));
  return snapshot.docs.map(entry => entry.id);
}
export async function storeFavorite(uid:string, id:string, saved:boolean) {
  const entry = doc(db(),'users',uid,'favorites',id);
  if (saved) await setDoc(entry,{savedAt:serverTimestamp()});
  else await deleteDoc(entry);
}

export async function readHydrationSetup(uid: string): Promise<{ profile: HydrationSetup | null; previousGoal: number | null }> {
  const data = (await getDocFromServer(doc(db(), 'users', uid, 'settings', 'hydration'))).data();
  const goal = data?.goalMl;
  return {
    profile: validHydrationSetup(data) ? { weightGrams: data.weightGrams, heightCm: data.heightCm, goalMl: data.goalMl } : null,
    previousGoal: typeof goal === 'number' && Number.isInteger(goal) && goal >= 250 && goal <= 8000 ? goal : null,
  };
}

export async function storeHydrationSetup(uid: string, profile: HydrationSetup) {
  if (!validHydrationSetup(profile)) throw new Error('Informe medidas válidas.');
  const firebase = getFirebaseServices();
  if (firebase?.auth.currentUser?.uid !== uid) throw new Error('Sessão indisponível.');
  await setDoc(doc(db(), 'users', uid, 'settings', 'hydration'), {
    weightGrams: profile.weightGrams, heightCm: profile.heightCm, goalMl: profile.goalMl,
  }, {merge:true});
}
