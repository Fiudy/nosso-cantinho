import { createECDH, createHash } from 'node:crypto';
import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import webpush from 'web-push';
import { COUPLE_PUSH_PAYLOAD, otherMember, remainingCooldown, validateDevice } from '@/lib/couple-push-policy';

const devicesCollection = 'privateCouplePushDevices';
const appName = 'nosso-cantinho-couple-push';
const maxDevices = 4;
const docId = (value: string) => createHash('sha256').update(value).digest('hex');
type Device = NonNullable<ReturnType<typeof validateDevice>>;

export function pushService() {
  const json = process.env.COUPLE_PUSH_FIREBASE_ADMIN_JSON;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const publicKey = process.env.COUPLE_PUSH_VAPID_PUBLIC_KEY;
  const privateKey = process.env.COUPLE_PUSH_VAPID_PRIVATE_KEY;
  const subject = process.env.COUPLE_PUSH_VAPID_SUBJECT;
  if (!json || !projectId || !publicKey || !privateKey || !subject || projectId.startsWith('demo-')) return null;
  try {
    const data = JSON.parse(json) as {project_id?: string; private_key?: string; client_email?: string};
    if (data.project_id !== projectId || !data.private_key || !data.client_email) return null;
    const vapidDetails = {subject,publicKey,privateKey};
    const subjectUrl = new URL(subject);
    if (subjectUrl.protocol !== 'https:' && subjectUrl.protocol !== 'mailto:') return null;
    const key = createECDH('prime256v1');
    key.setPrivateKey(Buffer.from(privateKey,'base64url'));
    if (key.getPublicKey().toString('base64url') !== publicKey) return null;
    const app = getApps().find(item=>item.name===appName)
      ?? initializeApp({credential:cert({projectId,clientEmail:data.client_email,privateKey:data.private_key}),projectId},appName);
    return {auth:getAuth(app),db:getFirestore(app),vapidDetails};
  } catch { return null; }
}
type Service = NonNullable<ReturnType<typeof pushService>>;

export async function authorizedUid(service: Service, authorization: string | null) {
  const token = authorization?.match(/^Bearer ([a-zA-Z0-9._-]{20,4096})$/)?.[1];
  if (!token) return null;
  const decoded = await service.auth.verifyIdToken(token,true).catch(()=>null);
  if (!decoded || !(await service.db.collection('access').doc(decoded.uid).get()).exists) return null;
  return decoded.uid;
}

export async function registerDevice({db}: Service, uid: string, device: Device) {
  const devices = db.collection(devicesCollection);
  const ref = devices.doc(docId(device.endpoint));
  return db.runTransaction(async tx => {
    const mine = await tx.get(devices.where('uid','==',uid).limit(maxDevices));
    if (mine.size >= maxDevices && !mine.docs.some(row=>row.id===ref.id)) return false;
    tx.set(ref,{uid,...device,updatedAt:Date.now()});
    return true;
  });
}

export async function removeDevice({db}: Service, uid: string, endpoint: string) {
  const ref = db.collection(devicesCollection).doc(docId(endpoint));
  await db.runTransaction(async tx=>{
    const row=await tx.get(ref);
    if (row.data()?.uid===uid) tx.delete(ref);
  });
}

export async function remindPartner({db,vapidDetails}: Service, uid: string) {
  const devices = db.collection(devicesCollection);
  const selection = await db.runTransaction(async tx => {
    const mine = await tx.get(db.collection('memberships').doc(uid));
    const id: unknown = mine.data()?.spaceId;
    if (typeof id !== 'string' || !/^[\w-]{1,64}$/.test(id)) return {kind:'unpaired'} as const;
    const spaceRef = db.collection('spaces').doc(id);
    const space = await tx.get(spaceRef);
    const partner = otherMember(uid, space.data() ?? undefined);
    if (!partner) return {kind:'unpaired'} as const;

    const [membership, partnerAccess, ownAccess] = await Promise.all([
      tx.get(db.collection('memberships').doc(partner)),
      tx.get(db.collection('access').doc(partner)),
      tx.get(db.collection('access').doc(uid)),
    ]);
    if (!ownAccess.exists || !partnerAccess.exists || membership.data()?.spaceId !== id) return {kind:'unpaired'} as const;
    const limit = spaceRef.collection('privateWaterPushCooldown').doc(uid);
    const last = (await tx.get(limit)).data()?.sentAt;
    const now = Date.now();
    const seconds = remainingCooldown(typeof last === 'number' ? last : null,now);
    if (seconds > 0) return {kind:'cooldown',seconds} as const;
    const subscriptions = await tx.get(devices.where('uid','==',partner).limit(maxDevices));
    const recipients = subscriptions.docs.flatMap(row => {
      const device = validateDevice(row.data());
      return device ? [{device,row}] : [];
    });
    if (!recipients.length) return {kind:'no-device'} as const;
    tx.set(limit,{sentAt:now});
    return {kind:'accepted',recipients} as const;
  });
  if (selection.kind!=='accepted') return selection;
  const delivery = await Promise.allSettled(selection.recipients.map(async ({device,row})=>{
    try {
      await webpush.sendNotification(device,JSON.stringify(COUPLE_PUSH_PAYLOAD),{vapidDetails,TTL:600,timeout:6000});
    } catch(error) {
      const status = (error as {statusCode?: number})?.statusCode;
      if ((status===404 || status===410) && row.updateTime) {
        // Avoid removing an endpoint re-registered while provider delivery was in flight.
        await row.ref.delete({lastUpdateTime:row.updateTime}).catch(()=>{});
      }
      throw error;
    }
  }));
  return {kind:delivery.some(result=>result.status==='fulfilled') ? 'sent' : 'send-failed'} as const;
}
