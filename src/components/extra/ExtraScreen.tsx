import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { coupleBack } from '@/lib/couple-navigation';
import { ArrowLeft, CalendarDays, Leaf } from 'lucide-react';
import type { useHydration } from '@/hooks/useHydration';
import type { ExtraPage } from '@/lib/screens';
import { WeeklyPlan } from './WeeklyPlan';
import { NutritionLookup } from './NutritionLookup';
import { AccountPassword } from './AccountPassword';
import { Goal, History } from './HydrationScreens';
import { FirebaseCouple, FirebaseProgress } from './FirebaseSpace';
import { coupleWaterEnabled } from '@/components/PartnerWaterCard';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { Couple, CoupleProgress, Devices, Privacy } from './HouseholdScreens';
import { BrandIcon } from '@/components/BrandIcon';
import type { BrandIconName } from '@/components/BrandIcon';

const intro: Record<ExtraPage,{title:string; kicker:string; summary:string; illustration:string; back:string; icon:BrandIconName}> = {
  '/planejamento': {title:'Planejamento semanal', kicker:'À MESA', summary:'Escolham o almoço e o jantar da semana, um dia de cada vez.', illustration:'planning', back:'/receitas', icon:'recipes'},
  '/alimentos': {title:'Alimentos e nutrição', kicker:'DA FEIRA À MESA', summary:'Conheça melhor o que vai no prato', illustration:'cooking', back:'/receitas', icon:'habits'},
  '/agua/historico': {title:'Histórico de água', kicker:'UM COPO DE CADA VEZ', summary:'Veja os copos que você registrou. Esses dados são seus.', illustration:'drinking', back:'/agua', icon:'water'},
  '/agua/meta': {title:'Meta de hidratação', kicker:'NO SEU RITMO', summary:'Defina quanto você quer acompanhar por dia, sem pressão.', illustration:'bottle', back:'/agua', icon:'water'},
  '/casal': {title:'Nosso espaço', kicker:'VIDA A DOIS', summary:'A rotina de vocês dois, num só lugar.', illustration:'couple', back:'/', icon:'heart'},
  '/casal/progresso': {title:'Progresso do casal', kicker:'PEQUENOS PASSOS', summary:'Vejam como andam as refeições e a lista de compras em conjunto.', illustration:'celebrating', back:'/casal', icon:'habits'},
  '/seguranca': {title:'Segurança da conta', kicker:'SEU ACESSO', summary:'Escolha uma senha para a conta em que você está conectado.', illustration:'mini', back:'/perfil', icon:'profile'},
  '/privacidade': {title:'Privacidade', kicker:'CADA UM COM SEU ESPAÇO', summary:'Entenda o que é individual e o que aparece para os dois.', illustration:'mini', back:'/perfil', icon:'profile'},
  '/dispositivos': {title:'Dispositivos', kicker:'LEMBRETES', summary:'Veja onde seus avisos estão ativos e configure este aparelho.', illustration:'couple-water', back:'/notificacoes', icon:'bell'},
};

export function ExtraScreen({path, hydration, onCelebrate}: {path: ExtraPage; hydration:ReturnType<typeof useHydration>; onCelebrate:(detail:string)=>void}) {
  const info = intro[path];
  const search = useSearchParams();
  const back = path === '/casal' ? coupleBack(search.get('de')) : info.back;
  return <>
    <header className="brief-top nc-top nc-extra-top">
      <Link href={back} aria-label="Voltar"><ArrowLeft size={22} /></Link>
      <h1><BrandIcon name={info.icon} />{info.title}</h1><span />
    </header>
    <div className={`brief-body nc-extra-body${path === '/alimentos' ? ' nc-nutrition-page' : ''}${path === '/casal' || path === '/casal/progresso' ? ' nc-pair-motion' : ''}`}>
      <div className="nc-extra-hero">
        <div><p className="nc-eyebrow">{info.kicker}</p><h2>{info.summary}</h2></div>
        <Image src={`/assets/brief/${info.illustration}.webp`} width={152} height={120} alt="" />
      </div>
      {path === '/planejamento' && <WeeklyPlan onCelebrate={onCelebrate} />}
      {path === '/alimentos' && <NutritionLookup />}
      {path === '/agua/historico' && <History hydration={hydration} />}
      {path === '/agua/meta' && <Goal hydration={hydration} onCelebrate={onCelebrate} />}
      {path === '/casal' && (useFirebaseBackend ? <FirebaseCouple hydration={hydration} /> : <Couple account={hydration} />)}
      {path === '/casal/progresso' && (useFirebaseBackend ? <FirebaseProgress /> : <CoupleProgress account={hydration} />)}
      {path === '/seguranca' && <AccountPassword uid={hydration.userId} />}
      {path === '/privacidade' && <Privacy shareDaily={coupleWaterEnabled} />}
      {path === '/dispositivos' && (useFirebaseBackend ? <section className="nc-extra-card"><h2>Lembretes em preparação</h2><p>O envio de notificações ainda não foi habilitado neste ambiente.</p></section> : <Devices account={hydration} />)}
    </div>
  </>;
}

export function RecipeShortcuts() {
  return <div className="nc-shortcuts">
    <Link href="/planejamento"><CalendarDays size={20} /><span>Planejar a semana</span><span aria-hidden="true">›</span></Link>
    <Link href="/alimentos"><Leaf size={20} /><span>Consultar alimentos</span><span aria-hidden="true">›</span></Link>
  </div>;
}
