import { pages, tabs } from './screens.ts';

const privatePages = new Set<string>([...Object.values(tabs), ...pages].filter(
  path => path !== '/login' && path !== '/cadastro',
));

export function isPrivateScreen(path: string, recipeExists: (slug: string) => boolean): boolean {
  if (privatePages.has(path)) return true;
  const match = /^\/receitas\/([a-z0-9-]+)$/.exec(path);
  return Boolean(match && (/^meal-\d{1,12}$/.test(match[1]) || recipeExists(match[1])));
}
