import { NextResponse } from 'next/server';
import { authorizedUid, pushService, registerDevice, remindPartner, removeDevice } from '@/lib/backend/couple-push-server';
import { parseCouplePushKind, safeEndpoint, validateDevice } from '@/lib/couple-push-policy';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const response = (code: string, status: number, extra?: Record<string,unknown>) =>
  NextResponse.json({code,...extra},{status,headers:{'Cache-Control':'no-store'}});

export function GET() {
  const service = pushService();
  return service ? response('ready',200,{publicKey:service.vapidDetails.publicKey}) : response('unconfigured',503);
}

async function payload(request: Request): Promise<unknown> {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json') || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size=0;
  let value='';
  try {
    while (true) {
      const next=await reader.read();
      if(next.done) break;
      size+=next.value.byteLength;
      if(size>4096) { await reader.cancel(); return null; }
      value+=decoder.decode(next.value,{stream:true});
    }
    return JSON.parse(value+decoder.decode());
  } catch { return null; }
  finally { reader.releaseLock(); }
}

async function attempt(request: Request, action: (service: NonNullable<ReturnType<typeof pushService>>,uid: string)=>Promise<Response>) {
  const service=pushService();
  if (!service) return response('unconfigured',503);
  try {
    const uid=await authorizedUid(service,request.headers.get('authorization'));
    if (!uid) return response('unauthorized',401);
    return await action(service,uid);
  } catch { return response('temporary',503); }
}

export function PUT(request: Request) {
  return attempt(request,async (service,uid)=>{
    const device=validateDevice(await payload(request));
    if(!device) return response('invalid-device',400);
    return await registerDevice(service,uid,device) ? response('enabled',200) : response('device-limit',409);
  });
}

export function DELETE(request: Request) {
  return attempt(request,async (service,uid)=>{
    const data=await payload(request);
    const endpoint=data && typeof data==='object' && 'endpoint' in data ? data.endpoint : null;
    if(!safeEndpoint(endpoint)) return response('invalid-device',400);
    await removeDevice(service,uid,endpoint);
    return response('disabled',200);
  });
}

export function POST(request: Request) {
  return attempt(request,async (service,uid)=>{
    const kind=request.body === null ? 'water' : parseCouplePushKind(await payload(request));
    if (!kind) return response('invalid-kind',400);
    const result=await remindPartner(service,uid,kind);
    return response(result.kind,result.kind==='sent' ? 200 : result.kind==='send-failed' ? 502 : 409);
  });
}
