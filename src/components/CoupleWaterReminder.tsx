'use client';

import { useEffect, useRef, useState } from 'react';
import { Bell } from 'lucide-react';
import { getFirebaseServices } from '@/lib/backend/firebase';

const api = '/api/push/couple';
type ServerReply = { code?:string; publicKey?:string };
const messages: Record<string,string> = {
  'no-device':'Seu par ainda precisa ativar os lembretes no aparelho dele.',
  'cooldown':'Você já mandou um lembrete. Aguarde até uma hora antes de mandar outro.',
  'unpaired':'Os dois perfis precisam estar conectados.',
  'send-failed':'O serviço de notificações não aceitou o lembrete. Tente mais tarde.',
  'device-limit':'Esta conta já tem quatro aparelhos com lembretes ativos.',
  'unauthorized':'Entre na sua conta novamente para continuar.',
};
const fallback = 'Não foi possível concluir agora. Confira sua conexão e tente novamente.';

function supported() {
  return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}
function decodeKey(key: string) {
  return Uint8Array.from(atob(key.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-key.length%4)%4)), value=>value.charCodeAt(0));
}
async function call(uid: string, method: 'PUT'|'DELETE'|'POST', body?: unknown) {
  const auth=getFirebaseServices()?.auth;
  const user=auth?.currentUser;
  if (!user || user.uid!==uid) return 'unauthorized';
  const token=await user.getIdToken();
  if (auth?.currentUser?.uid!==uid) return 'unauthorized';
  const response=await fetch(api,{
    method,headers:{Authorization:'Bearer '+token,...(body ? {'Content-Type':'application/json'} : {})},
    ...(body ? {body:JSON.stringify(body)} : {}),
  });
  const data=await response.json() as ServerReply;
  return data.code ?? 'temporary';
}

export function CoupleWaterReminder({uid}: {uid:string}) {
  const [publicKey,setPublicKey]=useState('');
  const [canReceive,setCanReceive]=useState(false);
  const [enabled,setEnabled]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState('');
  const [error,setError]=useState(false);
  const lock=useRef(false);
  const deviceMarker='nc-water-reminder-device:'+uid;

  useEffect(()=>{
    const controller=new AbortController();
    setCanReceive(supported());
    void fetch(api,{cache:'no-store',signal:controller.signal})
      .then(async response=>{
        if (!response.ok) return;
        const data=await response.json() as ServerReply;
        if (!controller.signal.aborted && typeof data.publicKey==='string') setPublicKey(data.publicKey);
      }).catch(()=>{});
    if (supported()) {
      void navigator.serviceWorker.getRegistration('/').then(reg=>reg?.pushManager.getSubscription()).then(sub=>{
        if (!controller.signal.aborted) setEnabled(Boolean(sub && Notification.permission==='granted' && localStorage.getItem(deviceMarker)==='on'));
      }).catch(()=>{});
    }
    return ()=>controller.abort();
  },[deviceMarker]);

  async function run(action:'send'|'enable'|'disable') {
    if (lock.current) return;
    lock.current=true;
    setBusy(true);
    setMessage('');
    setError(false);
    let fresh: PushSubscription | null=null;
    let registrationAccepted=false;
    try {
      if (action==='send') {
        const code=await call(uid,'POST');
        setError(code!=='sent');
        setMessage(code==='sent' ? 'Lembrete enviado ao seu par.' : messages[code] ?? fallback);
        return;
      }
      if (action==='enable') {
        const permission = await Notification.requestPermission();
        if (permission!=='granted') {
          setError(true);
          setMessage('Permita notificações neste aparelho para receber lembretes.');
          return;
        }
        await navigator.serviceWorker.register('/sw.js');
        let timer:ReturnType<typeof setTimeout>|undefined;
        let reg:ServiceWorkerRegistration;
        try {
          reg=await Promise.race([navigator.serviceWorker.ready,new Promise<never>((_,reject)=>{timer=setTimeout(()=>reject(new Error('worker indisponível')),6000);})]);
        } finally { clearTimeout(timer); }
        const old = await reg.pushManager.getSubscription();
        const expectedKey = decodeKey(publicKey);
        const actualKey = old?.options.applicationServerKey;
        if (old && (!actualKey || actualKey.byteLength !== expectedKey.length || new Uint8Array(actualKey).some((byte,i)=>byte!==expectedKey[i]))) {
          setError(true);
          setMessage('Este aparelho tem uma inscrição anterior. Desative os lembretes antigos antes de ativar estes.');
          return;
        }
        const subscription = old ?? await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:expectedKey});
        if (!old) fresh=subscription;
        const code=await call(uid,'PUT',subscription.toJSON());
        if(code!=='enabled') { setError(true);setMessage(messages[code] ?? fallback);return; }
        registrationAccepted=true;
        setEnabled(true);
        try { localStorage.setItem(deviceMarker,'on'); } catch {}
        setMessage('Este aparelho pode receber lembretes do seu par.');
        return;
      }
      const reg=await navigator.serviceWorker.getRegistration('/');
      const subscription=await reg?.pushManager.getSubscription();
      if (subscription) {
        const code=await call(uid,'DELETE',{endpoint:subscription.endpoint});
        if(code!=='disabled') {setError(true);setMessage(messages[code] ?? fallback);return;}
        await subscription.unsubscribe().catch(()=>{});
      }
      setEnabled(false);
      try { localStorage.removeItem(deviceMarker); } catch {}
      setMessage('Lembretes silenciados neste aparelho.');
    } catch { setError(true);setMessage(fallback); }
    finally {
      if(fresh && !registrationAccepted) void fresh.unsubscribe().catch(()=>{});
      lock.current=false;
      setBusy(false);
    }
  }

  if (!publicKey) return null;
  return <div className="nc-pair-reminder">
    <button className="nc-primary" type="button" disabled={busy} onClick={()=>void run('send')}><Bell size={19} /> Lembrar meu par de beber água</button>
    {canReceive && <button className="nc-pair-reminder-settings" type="button" disabled={busy} onClick={()=>void run(enabled ? 'disable' : 'enable')}>
      {enabled ? 'Silenciar neste aparelho' : 'Receber lembretes neste aparelho'}
    </button>}
    {!canReceive && <p>Para receber no iPhone, abra o Cantinho pelo ícone da tela inicial.</p>}
    {message && <p role={error ? 'alert' : 'status'}>{message}</p>}
  </div>;
}
