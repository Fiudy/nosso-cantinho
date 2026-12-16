'use client';

import { useEffect, useRef, useState } from 'react';
import { Bell, ChevronRight, Droplets, Heart } from 'lucide-react';
import { getFirebaseServices } from '@/lib/backend/firebase';

type PushKind = 'water' | 'miss-you';
type Action = PushKind | 'enable' | 'disable';

const api = '/api/push/couple';
type ServerReply = { code?:string; publicKey?:string };
const messages: Record<string,string> = {
  'no-device':'Seu par ainda precisa ativar as notificações no aparelho dele.',
  'unpaired':'Os dois perfis precisam estar conectados.',
  'send-failed':'O serviço de notificações não aceitou o envio. Tente mais tarde.',
  'device-limit':'Esta conta já tem quatro aparelhos com notificações ativas.',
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
  const [busy,setBusy]=useState<Action | null>(null);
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

  async function run(action:Action) {
    if (lock.current) return;
    lock.current=true;
    setBusy(action);
    setMessage('');
    setError(false);
    let fresh: PushSubscription | null=null;
    let registrationAccepted=false;
    try {
      if (action==='water' || action==='miss-you') {
        const code=await call(uid,'POST',{kind:action});
        setError(code!=='sent');
        setMessage(code==='sent' ? (action==='water' ? 'Lembrete de água enviado.' : 'Seu recado de saudade foi enviado.') : messages[code] ?? fallback);
        return;
      }
      if (action==='enable') {
        const permission = await Notification.requestPermission();
        if (permission!=='granted') {
          setError(true);
          setMessage('Permita notificações neste aparelho para receber recados.');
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
        setMessage('Este aparelho pode receber notificações do seu par.');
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
      setMessage('Notificações silenciadas neste aparelho.');
    } catch { setError(true);setMessage(fallback); }
    finally {
      if(fresh && !registrationAccepted) void fresh.unsubscribe().catch(()=>{});
      lock.current=false;
      setBusy(null);
    }
  }

  if (!publicKey) return null;
  return <section className="nc-extra-card nc-pair-reminder" aria-labelledby="pair-push-title">
    <header className="nc-pair-reminder-heading">
      <span>ENTRE NÓS</span>
      <h2 id="pair-push-title">Um recado pro meu par</h2>
      <p>Um toque vira notificação no aparelho do seu par.</p>
    </header>
    <div className="nc-pair-reminder-actions">
      <button className="nc-pair-push-action" data-kind="miss-you" type="button" disabled={busy!==null} onClick={()=>void run('miss-you')}>
        <span className="nc-pair-push-icon"><Heart size={22} aria-hidden="true" /></span>
        <span><strong>{busy==='miss-you' ? 'Enviando…' : 'Tô com saudade'}</strong><small>Mande um carinho fora do app.</small></span>
        <ChevronRight size={17} aria-hidden="true" />
      </button>
      <button className="nc-pair-push-action" data-kind="water" type="button" disabled={busy!==null} onClick={()=>void run('water')}>
        <span className="nc-pair-push-icon"><Droplets size={22} aria-hidden="true" /></span>
        <span><strong>{busy==='water' ? 'Enviando…' : 'Lembrar de beber água'}</strong><small>Um empurrãozinho pra mais um copo.</small></span>
        <ChevronRight size={17} aria-hidden="true" />
      </button>
    </div>
    {message && <p className="nc-pair-push-status" data-error={error} role={error ? 'alert' : 'status'}>{message}</p>}
    {canReceive ? <button className="nc-pair-reminder-settings" type="button" disabled={busy!==null} onClick={()=>void run(enabled ? 'disable' : 'enable')}>
      <Bell size={16} aria-hidden="true" />{enabled ? 'Silenciar neste aparelho' : 'Ativar notificações neste aparelho'}
    </button> : <p>Para receber no iPhone, abra o Cantinho pelo ícone da tela inicial.</p>}
  </section>;
}
