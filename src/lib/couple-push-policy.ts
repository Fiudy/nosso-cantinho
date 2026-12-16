const providerHosts = new Set(['fcm.googleapis.com', 'updates.push.services.mozilla.com', 'push.services.mozilla.com']);
const keyPattern = /^[A-Za-z0-9_-]+$/;
const couplePushCopy = {
  water: { title: 'Pausa pra um copo d’água?', body: 'Seu par passou pra te lembrar. Bora fazer uma pausa?', url: '/agua' },
  'miss-you': { title: 'Bateu saudade por aqui', body: 'Seu par pensou em você e mandou um carinho.', url: '/casal' },
} as const;
export type CouplePushKind = keyof typeof couplePushCopy;

export function parseCouplePushKind(payload: unknown): CouplePushKind | null {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload) || Object.keys(payload).length !== 1 || !('kind' in payload)) return null;
  return payload.kind === 'water' || payload.kind === 'miss-you' ? payload.kind : null;
}

export function couplePushPayload(kind: CouplePushKind, notificationId: string) {
  return { ...couplePushCopy[kind], tag: 'couple-' + kind + '-' + notificationId };
}

export function otherMember(uid: string, pair?: { owner?: unknown; partner?: unknown }) {
  const owner = pair?.owner;
  const partner = pair?.partner;
  if (typeof owner !== 'string' || typeof partner !== 'string' || !owner || !partner || owner === partner) return null;
  return uid === owner ? partner : uid === partner ? owner : null;
}

export function safeEndpoint(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 1800 || !value.startsWith('https://')) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password && !url.hash
      && url.pathname.length > 1 && (providerHosts.has(url.hostname) || url.hostname.endsWith('.push.apple.com'));
  } catch { return false; }
}

export function validateDevice(value: unknown) {
  if (value === null || typeof value !== 'object' || !('endpoint' in value) || !safeEndpoint(value.endpoint)
    || !('keys' in value) || value.keys === null || typeof value.keys !== 'object') return null;
  const p256dh = 'p256dh' in value.keys ? value.keys.p256dh : null;
  const auth = 'auth' in value.keys ? value.keys.auth : null;
  if (typeof p256dh !== 'string' || p256dh.length !== 87 || !keyPattern.test(p256dh)
    || Buffer.from(p256dh, 'base64url')[0] !== 4
    || typeof auth !== 'string' || auth.length !== 22 || !keyPattern.test(auth)) return null;
  return { endpoint:value.endpoint, keys:{p256dh,auth} };
}
