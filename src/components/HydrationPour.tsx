import { Plus } from 'lucide-react';
import { formatLitres } from '@/lib/calendar';
import { meterRatio } from '@/lib/rotina-motion';

const amounts = [250, 500, 1000] as const;

export function HydrationPour({ total, goal, pending, disabled, onAdd }:{
  total: number | null; goal: number; pending: number | null; disabled: boolean; onAdd: (amount:number)=>void;
}) {
  const ratio = meterRatio(total,goal);
  return <section className="nc-pour-card" aria-labelledby="nc-pour-title">
    <div className="nc-pour-art" aria-hidden="true" data-complete={ratio===1}>
      <svg viewBox="0 0 96 112" fill="none" focusable="false">
        <defs><clipPath id="nc-carafe-fill"><path d="M33 18h33l-5 12v12c0 10 14 12 14 28v21c0 8-5 13-12 13H30c-8 0-13-5-13-13V70c0-16 14-18 14-28V28l-6-10h8Z"/></clipPath></defs>
        <path d="M72 54h4a12 12 0 0 1 12 12v11a13 13 0 0 1-13 13h-5" stroke="#466657" strokeWidth="2.4"/>
        <path d="M33 18h33l-5 12v12c0 10 14 12 14 28v21c0 8-5 13-12 13H30c-8 0-13-5-13-13V70c0-16 14-18 14-28V28l-6-10h8Z" fill="#f6fff9"/>
        <g clipPath="url(#nc-carafe-fill)">
          <g className="nc-pour-fill" style={{transform:`translateY(${86*(1-ratio)}px)`}}>
            <path d="M12 21C24 12 37 24 50 19s20-4 32 0v88H12Z" />
            <path d="M17 25c13-7 23 4 37 0" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round"/>
          </g>
        </g>
        <path d="M33 18h33l-5 12v12c0 10 14 12 14 28v21c0 8-5 13-12 13H30c-8 0-13-5-13-13V70c0-16 14-18 14-28V28l-6-10h8Z" stroke="#466657" strokeWidth="2.4" strokeLinejoin="round"/>
        <path d="M70 82h-10m10-15h-7m5 29h-8" stroke="#466657" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="nc-pour-content">
      <span className="nc-pour-eyebrow">MEU REGISTRO DE HOJE</span>
      <h2 id="nc-pour-title">Adicionar água</h2>
      {total === null ? <p>Aguardando seus registros</p> : <p><b>{formatLitres(total)} L</b> de {formatLitres(goal)} L</p>}
      <div className="nc-pour-actions">{amounts.map(amount=><button key={amount} type="button" disabled={disabled || pending!==null} data-pending={pending===amount} onClick={()=>onAdd(amount)}><Plus size={15} aria-hidden="true"/>{amount===1000?'1 L':`${amount} mL`}</button>)}</div>
    </div>
  </section>;
}
