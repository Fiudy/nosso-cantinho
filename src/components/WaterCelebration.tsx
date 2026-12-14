import { createPortal } from 'react-dom';
import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { COUPLE_POSES, coupleFrameAt, coupleTimeline } from '@/lib/couple-sprite-timeline';
import type { CelebrationKind } from '@/lib/couple-sprite-timeline';

export const COUPLE_SPRITE_URL = '/assets/sprites/couple-poses.webp';

const pigment = ['#bc466b','#e68ba3','#b5dae5','#e7984d','#e7b751','#b77a99'];
const particles = [
  [5,43,-36,-34],[19,20,-23,-44],[82,24,24,-48],[94,45,31,-18],
  [14,64,-31,10],[87,65,32,9],[33,13,-12,-41],[68,12,12,-39],
] as const;

function SpriteEffects({kind, isKiss}: {kind: CelebrationKind; isKiss: boolean}) {
  return <div className="couple-pixel-effects" aria-hidden="true" data-impact={isKiss}>
    <svg viewBox="0 0 12 11" className="couple-pixel-heart" shapeRendering="crispEdges">
      <path fill="#701d3d" d="M1 0h4v1h2V0h4v1h1v5h-1v1h-1v1H9v1H8v1H7v1H5v-1H4V9H3V8H2V7H1V6H0V1h1z"/>
      <path fill="#e25f87" d="M2 1h2v1h1v1h2V2h1V1h2v1h1v3h-1v1H9v1H8v1H7v1H5V8H4V7H3V6H2V5H1V2h1z"/>
      <path fill="#ffc3cc" d="M2 2h2v1H3v2H2z"/>
    </svg>
    {particles.slice(0,kind==='goal'?8:4).map(([x,y,dx,dy],i)=><i key={i} style={{
      left:x+'%',top:y+'%','--dx':dx+'px','--dy':dy+'px','--tone':pigment[(i+(kind==='glass'?2:0))%pigment.length],
      '--delay':i*28+'ms',
    } as CSSProperties}/>)}
  </div>;
}

export function WaterCelebration({kind, detail, onFinish}: {
  kind: CelebrationKind; detail: string; onFinish: () => void;
}) {
  const timeline = useMemo(() => coupleTimeline(kind), [kind]);
  const [pose, setPose] = useState(() => coupleFrameAt(timeline, 0));
  const total = timeline.reduce((duration, frame) => duration + frame.duration, 0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    const boundaries = timeline.map((frame, index) => timeline.slice(0,index).reduce((end,current) => end + current.duration, frame.duration));
    function paint() {
      setPose(coupleFrameAt(timeline, Math.min(total-1,performance.now()-start), media.matches));
    }
    paint();
    media.addEventListener('change',paint);
    const timeouts = boundaries.slice(0,-1).map((ms) => window.setTimeout(paint, ms + 4));
    timeouts.push(window.setTimeout(onFinish, total));
    return () => {
      media.removeEventListener('change', paint);
      for (const timeout of timeouts) window.clearTimeout(timeout);
    };
  }, [timeline, total, onFinish]);

  if (!pose) return null;
  const cell = COUPLE_POSES.indexOf(pose);
  const isKiss = ['kiss','embrace','hug','bow'].includes(pose);
  return createPortal(<div className="couple-pixel-layer" data-kind={kind} aria-hidden="true" style={{'--celebration-duration':total+'ms'} as CSSProperties}>
    <div className="couple-pixel-stage">
      <div className="couple-pixel-glow" />
      <span className="couple-pixel-ground" />
      <div className="couple-pixel-avatar" data-pose={pose} style={{'--atlas-position':`${(cell%3)*50}% ${Math.floor(cell/3)*50}%`} as CSSProperties} />
      <SpriteEffects kind={kind} isKiss={isKiss} />
      <div className="couple-pixel-caption">
        <strong>{kind==='goal'?'Meta batida!':kind==='glass'?'Um gole, um beijo':'Mais um passo a dois'}</strong>
        <span>{detail}</span>
      </div>
    </div>
  </div>, document.body);
}
