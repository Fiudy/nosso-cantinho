import { createPortal } from 'react-dom';
import { useEffect } from 'react';
const KISS_MS = 1550;
const GOAL_MS = 2500;

export function WaterCelebration({kind, detail, onFinish}: {kind:'glass'|'goal'|'action'; detail:string; onFinish:()=>void}) {
  useEffect(() => {
    const id = window.setTimeout(onFinish, kind === 'goal' ? GOAL_MS : KISS_MS);
    return () => window.clearTimeout(id);
  }, [kind, onFinish]);
  return createPortal(<div className="water-kiss-layer" data-kind={kind} aria-hidden="true">
    <div className="water-kiss-card">
      <p className="water-kiss-kicker">NOSSO CANTINHO</p>
      <svg viewBox="0 0 300 256" className="water-kiss-scene" fill="none" aria-hidden="true">
        <ellipse cx="149" cy="235" rx="89" ry="10" fill="#DCA995" opacity=".33"/>
        <circle cx="150" cy="120" r="98" fill="#F8DCC9"/>
        <circle cx="150" cy="120" r="88" stroke="#FFF5EB" strokeWidth="1.2"/>
        <g className="kiss-her" stroke="#512A2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m97 181-7 39 13 5 14-38m3 1-6 37 16 2 10-40" fill="#A45C48"/>
          <path d="M90 218c-5 2-11 8-12 12-1 5 16 7 24 1l3-9m8 1-2 8c4 6 22 7 28 1 2-5-4-8-9-9" fill="#F5CBAA"/>
          <path d="M110 99c-16 3-23 29-33 86 16 12 49 12 70-1l-15-74-22-11Z" fill="#83324C"/>
          <path d="m104 122-5 46m18-40 2 52m9-42 11 39" stroke="#AF5870" opacity=".7"/>
          <path d="M103 105c-16 1-22-10-17-19-11-3-14-15-7-23-5-9 0-21 10-23-1-13 15-21 25-14 10-5 21 2 21 9 11 5 15 18 7 26 7 9 4 18-3 24 3 12-8 22-18 17-5 7-12 8-18 3Z" fill="#432629"/>
          <path d="M125 87v19c-8 7-19 5-20-1l4-16Z" fill="#A85F49"/>
          <g className="kiss-her-face">
            <path d="M104 58c6-4 14-10 17-16 6 5 13 9 14 16l3 10 8 5-7 4 4 4-6 2c0 9-7 13-17 10-15-3-23-15-23-24a7 7 0 0 1 7-11Z" fill="#B87556"/>
            <path d="M126 64q4 3 8-1m3 18 5-1" />
            <path d="M104 72c-7 1-8 10-3 14 4 3 9-1 9-5" stroke="#F4C57F"/>
            <ellipse cx="126" cy="74" rx="5" ry="2.6" fill="#DB846F" stroke="none"/>
          </g>
          <path d="M99 112c-9 4-9 17-5 24l11 14c5 6 10 4 14 0l26-22c4-3 6-9 2-11-1-1-4-1-7 1l-25 15-5-13c-3-7-6-10-11-8Z" fill="#B87556"/>
          <path d="M88 46q8-7 12 0m-17 11q7-6 12 0m-12 15q8-5 12 1m-8 17q6-5 11 0m7-52q7-6 13-3" stroke="#885440" opacity=".85"/>
          <path d="M92 214h11m12 3 14 1" stroke="#FBBA92"/>
        </g>
        <g className="kiss-him" stroke="#4B2C2A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m172 170-8 51 13 6 14-44 9 43 14-5-5-54Z" fill="#665540"/>
          <path d="M164 218c-7 3-13 8-12 12 3 6 20 6 27 0v-9m19 0 2 9c5 6 26 5 27-1 0-4-7-8-13-10" fill="#FFF0D6"/>
          <path d="M176 96c-20 8-21 28-15 77 12 12 38 12 54 1l-2-45c-1-24-15-32-20-34Z" fill="#435935"/>
          <path d="M169 130c2 14 1 28-1 38m30-42 3 43" stroke="#698353" />
          <path d="m173 84 4 17c7 6 17 1 19-5l-5-19Z" fill="#CA8864"/>
          <g className="kiss-his-face">
            <path d="M160 41c-8 7-9 17-8 26l-6 8 7 4-4 4 7 1c1 9 8 12 16 9 17-5 26-18 27-31 2-21-22-33-39-21Z" fill="#DA9872"/>
            <path d="M152 55c-4-4-6-11-1-16-1-8 8-13 15-11 4-8 16-9 23-4 7-2 15 3 16 10 8 3 10 12 7 18 2 10-3 17-11 17l-8-7c3-8-2-16-11-16-11 2-18-6-20-2-3 6-5 8-10 11Z" fill="#3C2B2B"/>
            <path d="M151 63q6-4 15-2l-2 10q-4 7-10 2Zm15 0 24-5m-34 5q4 3 7 0m-12 18 5 1"/>
            <path d="M192 59c11-7 13 9 2 13" fill="#DA9872"/>
            <ellipse cx="165" cy="77" rx="5" ry="2.6" fill="#E38A71" stroke="none"/>
            <path d="M159 34q5-3 9-1m8-7q6-2 11 1m8 9q5 1 6 6" stroke="#8D5B46"/>
          </g>
          <path d="M196 111c7 0 12 7 7 15l-12 20c-4 6-9 6-15 5l-36-6c-9-1-11-8-6-10 4-2 11-1 15 0l27 2 7-17c3-5 8-10 13-9Z" fill="#DA9872"/>
        </g>
        <g className="kiss-heart" fill="#A93F5E">
          <path d="M150 43c-21-13-22-24-15-29 6-4 12-1 15 4 3-5 10-8 16-4 7 5 5 16-16 29Z"/>
          <path d="M137 22q1-6 6-4" fill="none" stroke="#FFD7CC" strokeWidth="2" strokeLinecap="round"/>
        </g>
        <g className="kiss-sparks" stroke="#A36049" strokeWidth="2" strokeLinecap="round">
          <path d="M59 75v15m-7-7h14m171 11v17m-8-8h16M79 161v9m-4-5h8m143-121v13m-6-6h12"/>
          <circle cx="65" cy="122" r="2" fill="#A36049"/><circle cx="239" cy="146" r="2" fill="#A36049"/>
        </g>
      </svg>
      <strong>{kind === 'goal' ? 'Meta batida!' : kind === 'glass' ? 'Um gole, um beijo' : 'Um beijo por mais um passo'}</strong>
      <span>{detail}</span>
    </div>
  </div>, document.body);
}
