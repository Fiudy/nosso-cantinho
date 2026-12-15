'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { COUPLE_POSES } from '@/lib/couple-sprite-timeline';
import { WELCOME_CUES, welcomePoseAt, welcomeRedirectDelay } from '@/lib/welcome-scene';

export function CantinhoWelcome({ name, onContinue }: { name: string; onContinue: () => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  const [pose, setPose] = useState(welcomePoseAt(0));
  const [reduce, setReduce] = useState<boolean | null>(null);
  const [interacted, setInteracted] = useState(false);
  const leaving = useRef(false);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncMotion() { setReduce(query.matches); }
    syncMotion();
    query.addEventListener('change', syncMotion);
    return () => query.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (reduce !== false) return;
    const initial = performance.now();
    const times = WELCOME_CUES.map(({at})=>window.setTimeout(() => {
      setPose(welcomePoseAt(performance.now() - initial + 1));
    },at));
    return () => times.forEach(window.clearTimeout);
  }, [reduce]);

  useEffect(() => {
    if (reduce === null) return;
    const delay = welcomeRedirectDelay(reduce, interacted);
    if (delay === null) return;
    const timer = window.setTimeout(() => {
      if (leaving.current) return;
      leaving.current=true;
      onContinue();
    }, delay);
    return () => window.clearTimeout(timer);
  }, [interacted, onContinue, reduce]);

  function continueNow() {
    if (leaving.current) return;
    leaving.current = true;
    onContinue();
  }

  const current = reduce ? 'embrace' : pose;
  const cell = COUPLE_POSES.indexOf(current);

  return (
    <main id="conteudo" className="nc-welcome-scene" onPointerDownCapture={()=>setInteracted(true)} onKeyDownCapture={event=>{
      setInteracted(true);
      if (event.key==='Escape') continueNow();
    }}>
      <div className="nc-welcome-brand">
        <Image src="/assets/brief/app-icon.webp" width={36} height={36} alt="" />
        <span>Nosso Cantinho</span>
      </div>

      <div className="nc-welcome-keepsake" aria-hidden="true" data-pose={current}>
        <div className="nc-welcome-arch" />
        <svg className="nc-welcome-ornament" viewBox="0 0 250 242" fill="none" aria-hidden="true">
          <path d="M35 174c10-16 14-36 11-53m0 20c-8 1-14-3-16-10 9-1 14 3 16 10Zm0 13c7 1 13-4 15-11-7-1-13 4-15 11Zm170 9c-9-11-11-29-8-43m0 14c7 0 12-5 13-11-7 0-12 4-13 11Zm2 15c-8-1-13-5-15-12 8 0 13 5 15 12Z" stroke="#78805a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M47 73h10m-5-5v10M194 80h12m-6-6v12M180 55h7m-3.5-3.5v7" stroke="#bb8067" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M51 194c32-15 117-16 149-1" stroke="#a26953" strokeOpacity=".38" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="nc-welcome-ground" />
        <span className="nc-welcome-sprite" style={{ '--welcome-cell':`${(cell%3)*50}% ${Math.floor(cell/3)*50}%` } as CSSProperties} />
        <svg className="nc-welcome-heart" width="25" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20C10 18 3 13.7 3 8.8 3 4.4 8.7 3.1 12 7c3.3-3.9 9-2.6 9 1.8 0 4.9-7 9.2-9 11.2Z" fill="currentColor" />
        </svg>
      </div>

      <div className="nc-welcome-copy">
        <div className="nc-welcome-overline"><i /> UM MOMENTO A DOIS <i /></div>
        <h1 ref={title} tabIndex={-1}>{name ? <>Que bom te ver,<br />{name}!</> : 'Que bom te ver!'}</h1>
        <p>Cuidar da gente também é uma forma de amar.</p>
      </div>

      <button type="button" className="nc-welcome-continue" onFocus={()=>setInteracted(true)} onClick={continueNow}>
        Ir para o início <ArrowRight size={19} aria-hidden="true" />
      </button>
    </main>
  );
}
