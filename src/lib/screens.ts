export const tabs = {
  home: '/', recipes: '/receitas', water: '/agua', shopping: '/compras', profile: '/perfil',
} as const;
export type Tab = keyof typeof tabs;
export const pages = ['/login', '/cadastro', '/favoritos', '/notificacoes', '/preferencias'] as const;
export const recipeSlug = (title: string) => title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function activeTab(path: string): Tab {
  if (path.startsWith('/receitas') || path === '/favoritos') return 'recipes';
  if (path === '/agua') return 'water';
  if (path === '/compras') return 'shopping';
  if (['/perfil', '/notificacoes', '/preferencias'].includes(path)) return 'profile';
  return 'home';
}
