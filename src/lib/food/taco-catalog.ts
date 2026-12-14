import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export const catalogSource = 'TACO · NEPA/UNICAMP (4ª ed.)';
const nutrientColumns = {
  kcal:['Energia','kcal'], protein:['Proteína','g'], carbs:['Carboidratos','g'], fat:['Gorduras','g'],
  fiber:['Fibra alimentar','g'], calcium:['Cálcio','mg'], sodium:['Sódio','mg'], iron:['Ferro','mg'],
  vitaminC:['Vitamina C','mg'], potassium:['Potássio','mg'], magnesium:['Magnésio','mg'],
  phosphorus:['Fósforo','mg'], zinc:['Zinco','mg'], copper:['Cobre','mg'], manganese:['Manganês','mg'],
  cholesterol:['Colesterol','mg'], retinol:['Retinol','µg'], thiamine:['Tiamina','mg'],
  riboflavin:['Riboflavina','mg'], pyridoxine:['Piridoxina','mg'], niacin:['Niacina','mg'],
} as const;

type Column = keyof typeof nutrientColumns;
type Row = Record<Column, number|null> & { id:number; name:string; category:string };
let instance: DatabaseSync | undefined;
function database() {
  return instance ??= new DatabaseSync(join(process.cwd(),'data','taco-v4.sqlite'), {readOnly:true});
}

export const normalizeFood = (value:string) => value.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR').trim();
const formatFood = ({id,name,category,...values}: Row, grams = 100) => ({
  id:'taco-unicamp-' + id,
  numericId:id,
  name,
  category,
  source:catalogSource,
  basis:`Por ${grams.toLocaleString('pt-BR')} g da parte comestível.`,
  nutrients:Object.entries(nutrientColumns).flatMap(([column,[label,unit]]) => {
    const value = values[column as Column];
    return value === null ? [] : [{name:label,value:Math.round(value * grams) / 100,unit}];
  }),
});

export type CatalogQuery = {
  terms?:string; category?:string; limit?:number; page?:number;
  ranking?:'protein'|'fiber'|'low-calorie';
  minProtein?:number; maxCalories?:number;
};
export function catalog(query: CatalogQuery = {}) {
  const tokens = normalizeFood(query.terms ?? '').split(/[^a-z0-9]+/g).filter(Boolean).slice(0,8);
  const clauses = tokens.map(()=>'search_name LIKE ?');
  const values: (string|number)[] = tokens.map(token=>`%${token}%`);
  const ranking = {protein:'protein DESC,id',fiber:'fiber DESC,id','low-calorie':'kcal ASC,id'} as const;
  if (query.ranking) clauses.push((query.ranking==='low-calorie'?'kcal':query.ranking)+' IS NOT NULL');
  if (query.category) { clauses.push('category = ?'); values.push(query.category); }
  if (query.minProtein !== undefined) { clauses.push('protein >= ?'); values.push(query.minProtein); }
  if (query.maxCalories !== undefined) { clauses.push('kcal <= ?'); values.push(query.maxCalories); }
  let order = query.ranking ? ranking[query.ranking] : 'id';
  if (!query.ranking && tokens.length) {
    order = 'CASE WHEN search_name = ? THEN 0 WHEN search_name LIKE ? THEN 1 ELSE 2 END, id';
    values.push(tokens.join(' '),tokens[0]+'%');
  }
  const limit = Math.min(Math.max(query.limit ?? 16,1),50);
  const page = Math.min(Math.max(query.page ?? 1,1),60);
  return (database().prepare(`SELECT * FROM food ${clauses.length ? 'WHERE '+clauses.join(' AND ') : ''} ORDER BY ${order} LIMIT ? OFFSET ?`)
    .all(...values,limit,(page-1)*limit) as unknown as Row[]).map(row=>formatFood(row));
}

export function searchCatalog(terms:string) {
  if (!/[a-z0-9]/.test(normalizeFood(terms))) return [];
  return catalog({terms});
}
export function catalogStats() {
  return database().prepare('SELECT COUNT(*) AS foods, COUNT(DISTINCT category) AS categories FROM food').get() as {foods:number;categories:number};
}
export function catalogCategories() {
  return database().prepare('SELECT category AS name, COUNT(*) AS foods FROM food GROUP BY category ORDER BY category').all();
}
export function catalogAverages() {
  return database().prepare('SELECT AVG(kcal) AS kcal, AVG(protein) AS protein, AVG(carbs) AS carbs, AVG(fat) AS fat FROM food').get();
}
export function catalogFood(id: number,grams=100) {
  const row = database().prepare('SELECT * FROM food WHERE id = ?').get(id) as unknown as Row|undefined;
  return row ? formatFood(row,grams) : null;
}
export function randomCatalogFood() {
  return formatFood(database().prepare('SELECT * FROM food ORDER BY RANDOM() LIMIT 1').get() as unknown as Row);
}
