import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc, Timestamp, writeBatch } from 'firebase/firestore';

let env;
const projectId = 'demo-nosso-cantinho';
const pair = 'test-household';
const code = 'd19cdea1178e427ca988dcf740419ab3';
const verified = (id) => env.authenticatedContext(id,{email_verified:true}).firestore();

before(async () => {
  if (!process.env.FIRESTORE_EMULATOR_HOST) throw new Error('Use npm run test:firebase.');
  env = await initializeTestEnvironment({projectId,firestore:{rules:readFileSync('firestore.rules','utf8')}});
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (context) => {
    const db=context.firestore();
    await Promise.all(['agua-a','agua-b','meta-a','meta-b','par-a','par-b'].map(uid => setDoc(doc(db,'access',uid), {name:'Teste'})));
  });
});
after(async () => { await env?.cleanup(); });

test('hidratação é só do perfil autorizado e valida volume e timestamp', async () => {
  const a=verified('agua-a');
  const b=verified('agua-b');
  const docPath=['users','agua-a','water','sample'];
  await assertSucceeds(setDoc(doc(a,...docPath),{amountMl:250,consumedAt:serverTimestamp()}));
  await assertSucceeds(getDocs(collection(a,'users','agua-a','water')));
  await assertFails(getDoc(doc(b,...docPath)));
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(),...docPath)));
  await assertSucceeds(getDoc(doc(env.authenticatedContext('agua-a',{email_verified:false}).firestore(),...docPath)));
  await assertFails(getDoc(doc(a,'access','agua-b')));
  await assertFails(setDoc(doc(a,'access','agua-a'),{name:'Troca'}));
  await assertFails(setDoc(doc(verified('outra'),'users','outra','settings','hydration'),{goalMl:1800}));
  await assertFails(setDoc(doc(verified('outra'),'access','outra'),{name:'Intruso'}));
  await assertFails(setDoc(doc(a,'users','agua-a','water','volume-invalido'),{amountMl:2001,consumedAt:serverTimestamp()}));
  await assertFails(setDoc(doc(a,'users','agua-a','water','data-invalida'),{amountMl:100,consumedAt:Timestamp.fromMillis(0)}));
});

test('metas e preferências persistem sem permitir troca de conta', async () => {
  const a=verified('meta-a');
  const b=verified('meta-b');
  const p=['users','meta-a','settings','hydration'];
  await assertSucceeds(setDoc(doc(a,...p),{goalMl:1800}));
  assert.equal((await getDoc(doc(a,...p))).data().goalMl,1800);
  await assertFails(setDoc(doc(a,...p),{goalMl:8100}));
  await assertFails(setDoc(doc(b,...p),{goalMl:1800}));
  await assertSucceeds(setDoc(doc(a,'users','meta-a','settings','food'),{allergies:['leite']}));
  await assertFails(getDoc(doc(b,'users','meta-a','settings','food')));
});

test('convite é explícito, de uso único, e apenas duas contas compartilham compras e refeições', async () => {
  const a=verified('par-a'), b=verified('par-b'), outsider=verified('outra');
  await assertFails(setDoc(doc(b,'memberships','par-b'),{spaceId:pair}));
  const create=writeBatch(a);
  create.set(doc(a,'spaces',pair),{owner:'par-a',partner:null,inviteCode:code,createdAt:serverTimestamp()});
  create.set(doc(a,'memberships','par-a'),{spaceId:pair});
  create.set(doc(a,'invites',code),{owner:'par-a',spaceId:pair,expiresAt:Timestamp.fromMillis(Date.now()+86400000)});
  await assertSucceeds(create.commit());
  await assertFails(getDocs(collection(outsider,'invites')));
  await assertFails(getDoc(doc(b,'spaces',pair)));
  assert.equal((await assertSucceeds(getDoc(doc(b,'invites',code)))).data().spaceId,pair);
  const join=writeBatch(b);
  join.update(doc(b,'spaces',pair),{partner:'par-b'});
  join.set(doc(b,'memberships','par-b'),{spaceId:pair});
  join.delete(doc(b,'invites',code));
  await assertSucceeds(join.commit());
  await assertSucceeds(getDoc(doc(b,'spaces',pair)));
  await assertFails(getDoc(doc(outsider,'spaces',pair)));
  await assertFails(deleteDoc(doc(outsider,'invites',code)));
  const x={name:'Arroz',quantity:'1 pacote',checked:false,creator:'par-a',category:'Grãos',createdAt:serverTimestamp()};
  await assertSucceeds(setDoc(doc(a,'spaces',pair,'shopping','item'),x));
  await assertSucceeds(getDocs(collection(b,'spaces',pair,'shopping')));
  await assertFails(getDocs(collection(outsider,'spaces',pair,'shopping')));
  await assertSucceeds(setDoc(doc(a,'spaces',pair,'meals','2026-12-10_jantar'),{day:'2026-12-10',slot:'jantar',recipe:'frango-grelhado'}));
  await assertSucceeds(getDocs(collection(b,'spaces',pair,'meals')));
  await assertFails(getDocs(collection(outsider,'spaces',pair,'meals')));
});

test('somente o titular corrige o volume ou exclui o próprio registro', async () => {
  const a = verified('agua-a'), b = verified('agua-b');
  const p = ['users','agua-a','water','corrigir'];
  const entry = doc(a,...p);
  await assertSucceeds(setDoc(entry,{amountMl:250,consumedAt:serverTimestamp()}));
  const consumedAt = (await getDoc(entry)).data().consumedAt;
  await assertFails(setDoc(doc(b,...p),{amountMl:300},{merge:true}));
  await assertFails(deleteDoc(doc(b,...p)));
  await assertFails(setDoc(entry,{amountMl:10},{merge:true}));
  await assertFails(setDoc(entry,{consumedAt:Timestamp.fromMillis(0)},{merge:true}));
  await assertSucceeds(setDoc(entry,{amountMl:300},{merge:true}));
  const result = (await getDoc(entry)).data();
  assert.equal(result.amountMl,300);
  assert.ok(result.consumedAt.isEqual(consumedAt));
  await assertSucceeds(deleteDoc(entry));
  assert.equal((await getDoc(entry)).exists(),false);
});

test('favoritos usam identificador estável e ficam privados por conta', async () => {
  const a = verified('agua-a'), b = verified('agua-b');
  const p = ['users','agua-a','favorites','meal-12345'];
  await assertFails(setDoc(doc(b,...p),{savedAt:serverTimestamp()}));
  await assertFails(setDoc(doc(a,'users','agua-a','favorites','Receita inválida'),{savedAt:serverTimestamp()}));
  await assertSucceeds(setDoc(doc(a,...p),{savedAt:serverTimestamp()}));
  await assertSucceeds(getDocs(collection(a,'users','agua-a','favorites')));
  await assertFails(getDoc(doc(b,...p)));
  await assertFails(deleteDoc(doc(b,...p)));
  await assertSucceeds(deleteDoc(doc(a,...p)));
});

test('onboarding: medidas e meta são privadas, validadas juntas e compatíveis com metas antigas', async () => {
  const a = verified('meta-a'), b = verified('meta-b');
  const path = ['users', 'meta-a', 'settings', 'hydration'];
  const profile = { goalMl: 2450, weightGrams: 70000, heightCm: 170 };
  await assertSucceeds(setDoc(doc(a,...path), { goalMl: 2300 }));
  await assertFails(setDoc(doc(a,...path), { goalMl: 2450, weightGrams: 70000 }));
  await assertFails(setDoc(doc(a,...path), { ...profile, heightCm: 20 }));
  await assertFails(setDoc(doc(a,...path), { ...profile, weightGrams: 999999 }));
  await assertFails(setDoc(doc(a,...path), { ...profile, extra: true }));
  await assertSucceeds(setDoc(doc(a,...path), profile));
  await assertFails(getDoc(doc(b,...path)));
  await assertFails(setDoc(doc(b,...path), profile));
  await assertSucceeds(setDoc(doc(a,...path), { goalMl: 2500 }, { merge: true }));
  assert.equal((await getDoc(doc(a,...path))).data().weightGrams, 70000);
});

test('resumo de água fica disponível apenas ao par, sem histórico nem medidas', async () => {
  const a = verified('par-a'), b = verified('par-b'), outsider = verified('agua-a');
  const anonymous = env.unauthenticatedContext().firestore();
  const spaceId = 'test-summary';
  await env.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    await setDoc(doc(db,'spaces',spaceId),{owner:'par-a',partner:'par-b'});
  });
  const day = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bahia',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const start = Timestamp.fromDate(new Date(day+'T00:00:00-03:00'));
  const path = ['spaces',spaceId,'hydrationDays',String(start.toMillis()),'totals','par-a'];
  assert.equal((await assertSucceeds(getDoc(doc(b,...path)))).exists(),false);
  await assertSucceeds(setDoc(doc(a,...path),{dayStart:start,totalMl:725}));
  assert.equal((await assertSucceeds(getDoc(doc(b,...path)))).data().totalMl,725);
  await assertFails(getDoc(doc(outsider,...path)));
  await assertFails(getDoc(doc(anonymous,...path)));
  await assertFails(getDocs(collection(b,...path.slice(0,-1))));
  await assertFails(setDoc(doc(b,...path),{dayStart:start,totalMl:1}));
  await assertFails(setDoc(doc(a,...path),{dayStart:start,totalMl:725,weightGrams:70000}));
  await assertFails(setDoc(doc(a,...path),{dayStart:Timestamp.fromMillis(start.toMillis()-86400000),totalMl:725}));
  await assertSucceeds(setDoc(doc(a,...path),{dayStart:start,totalMl:0}));
  assert.equal((await assertSucceeds(getDoc(doc(b,...path)))).data().totalMl,0);
  const oldPath = ['spaces',spaceId,'hydrationDays',String(start.toMillis()-86400000),'totals','par-a'];
  await env.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(),...oldPath),{dayStart:Timestamp.fromMillis(start.toMillis()-86400000),totalMl:500});
  });
  await assertFails(getDoc(doc(b,...oldPath)));
  await assertFails(getDoc(doc(b,'users','par-a','settings','hydration')));
  await env.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    await setDoc(doc(db,'spaces',spaceId),{owner:'par-a',partner:null});
  });
  await assertFails(getDoc(doc(b,...path)));
  await assertFails(getDoc(doc(a,...path)));
});
