// The decoded subject only selects a document. Firestore verifies the signature,
// audience, expiry and owner-only access. Never authorize from decoded claims alone.
export async function authorizeFirebaseFood(
  authorization: string | null,
  projectId: string | undefined,
  emulator: boolean,
  request: typeof fetch = fetch,
): Promise<200 | 401 | 403 | 503> {
  if (!projectId || !/^[a-z0-9-]{5,40}$/.test(projectId) || (emulator && !projectId.startsWith('demo-'))) return 503;
  if (!authorization || authorization.length > 8192) return 401;
  const match = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]*)$/.exec(authorization);
  if (!match) return 401;
  let uid: string;
  try {
    const data: { sub?: unknown } = JSON.parse(Buffer.from(match[2], 'base64url').toString('utf8'));
    if (typeof data.sub !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(data.sub)) return 401;
    uid = data.sub;
  } catch { return 401; }

  const host = emulator ? 'http://127.0.0.1:8080' : 'https://firestore.googleapis.com';
  try {
    const response = await request(
      host + '/v1/projects/' + projectId + '/databases/(default)/documents/access/' + uid + '?mask.fieldPaths=name',
      {headers: {Authorization: authorization}, redirect:'error', cache:'no-store', signal:AbortSignal.timeout(5000)},
    );
    if (response.status === 200) return 200;
    if (response.status === 401) return 401;
    if (response.status === 403 || response.status === 404) return 403;
    return 503;
  } catch { return 503; }
}
