export const tabs = {
  home: '/', recipes: '/receitas', water: '/agua', shopping: '/compras', profile: '/perfil',
} as const;

export type Tab = keyof typeof tabs;

export const screenTitles: Record<string, string> = {
  '/receitas': 'Receitas', '/agua': 'Água', '/compras': 'Lista de compras', '/perfil': 'Meu perfil',
  '/login': 'Entrar', '/cadastro': 'Criar conta', '/favoritos': 'Favoritos', '/notificacoes': 'Notificações',
  '/preferencias': 'Preferências alimentares', '/planejamento': 'Planejamento semanal',
  '/alimentos': 'Alimentos e nutrição', '/agua/historico': 'Histórico de água',
  '/agua/meta': 'Meta de hidratação', '/agua/configurar': 'Configurar hidratação', '/casal': 'Nosso espaço', '/casal/progresso': 'Progresso do casal',
  '/seguranca': 'Segurança da conta', '/privacidade': 'Privacidade', '/dispositivos': 'Dispositivos e lembretes',
};

export const extraPages = [
  '/planejamento', '/alimentos', '/agua/historico', '/agua/meta',
  '/casal', '/casal/progresso', '/seguranca', '/privacidade', '/dispositivos',
] as const;
export type ExtraPage = (typeof extraPages)[number];
export function isExtraPage(path: string): path is ExtraPage {
  return extraPages.some((page) => path === page);
}
export const pages = Object.keys(screenTitles);
export const recipeSlug = (title: string) => title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function activeTab(path: string): Tab {
  if (path.startsWith('/receitas') || ['/favoritos', '/planejamento', '/alimentos'].includes(path)) return 'recipes';
  if (path === '/agua' || path.startsWith('/agua/')) return 'water';
  if (path === '/compras') return 'shopping';
  if (['/perfil', '/notificacoes', '/preferencias', '/seguranca', '/privacidade', '/dispositivos'].includes(path) || path.startsWith('/casal')) return 'profile';
  return 'home';
}
