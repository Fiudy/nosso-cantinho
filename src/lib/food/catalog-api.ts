import { catalog, catalogAverages, catalogCategories, catalogFood, catalogSource, catalogStats, randomCatalogFood } from './taco-catalog.ts';

const json = (response:unknown,status=200) => Response.json(response,{status,headers:{'Cache-Control':'private, no-store'}});
const invalid = () => json({error:'Parâmetros inválidos.'},400);
function numberParam(params:URLSearchParams,key:string,max:number,minimum=0,integer=false) {
  const raw = params.get(key);
  if (raw === null) return undefined;
  if (!/^\d+(\.\d{1,3})?$/.test(raw)) throw new Error();
  const value = Number(raw);
  if (!Number.isFinite(value) || value < minimum || value > max || (integer && !Number.isInteger(value))) throw new Error();
  return value;
}
export function browseCatalog(request: Request) {
  const params = new URL(request.url).searchParams;
  const view = params.get('view') ?? 'list';
  try {
    if (view === 'stats') return json({source:catalogSource,...catalogStats()});
    if (view === 'categories') return json({source:catalogSource,categories:catalogCategories(),...{total:catalogStats().foods}});
    if (view === 'averages') return json({source:catalogSource,averages:catalogAverages(),basis:'Média dos itens com valor registrado, por 100 g.'});
    if (view === 'random') return json({food:randomCatalogFood()});
    if (view === 'detail' || view === 'portion') {
      const id = numberParam(params,'id',597,1,true);
      const grams = view === 'portion' ? numberParam(params,'grams',3000,1) : 100;
      if (!id || !grams) return invalid();
      const food = catalogFood(id,grams);
      return food ? json({food}) : json({error:'Alimento não encontrado.'},404);
    }
    if (view !== 'list' && view !== 'ranking') return invalid();
    const terms = params.get('q')?.trim();
    const category = params.get('category')?.trim();
    if ((terms?.length ?? 0)>80 || (category?.length ?? 0)>100) return invalid();
    const ranking = params.get('by');
    if (view==='ranking' && ranking!=='protein' && ranking!=='fiber' && ranking!=='low-calorie') return invalid();
    const minProtein = numberParam(params,'minProtein',100);
    const maxCalories = numberParam(params,'maxCalories',1000);
    const limit = numberParam(params,'limit',50,1,true);
    const page = numberParam(params,'page',60,1,true);
    return json({source:catalogSource,foods:catalog({ terms,category,minProtein,maxCalories,page,
      limit:limit ?? (view==='ranking' ? 10 : 16),
      ranking:view==='ranking' ? ranking as 'protein'|'fiber'|'low-calorie' : undefined,
    })});
  } catch (error) {
    // Parameter parsing errors use an empty Error; database errors are not invalid searches.
    return error instanceof Error && !error.message ? invalid() : json({error:'O catálogo está temporariamente indisponível.'},503);
  }
}
export async function calculateCatalogMeal(request:Request) {
  try {
    const body = await request.text();
    if (body.length>3500) return invalid();
    const items: unknown = JSON.parse(body)?.items;
    if (!Array.isArray(items) || !items.length || items.length>20) return invalid();
    const foods = items.map((item: unknown)=>{
      if (!item || typeof item !== 'object') return null;
      const {id,grams} = item as Record<string,unknown>;
      return typeof id==='number' && Number.isInteger(id) && id>=1 && id<=597 &&
        typeof grams==='number' && Number.isFinite(grams) && grams>=1 && grams<=3000 ? catalogFood(id,grams) : null;
    });
    if (foods.some(f=>!f)) return invalid();
    const summary = new Map<string,{name:string;unit:string;value:number;itemsWithData:number}>();
    for (const food of foods) for (const {name,unit,value} of food!.nutrients) {
      const item=summary.get(name) ?? {name,unit,value:0,itemsWithData:0};
      item.value+=value;
      item.itemsWithData++;
      summary.set(name,item);
    }
    const nutrients=[...summary.values()].map(n=>({...n,value:Math.round(n.value*100)/100,complete:n.itemsWithData===foods.length}));
    return json({source:catalogSource,foods,nutrients});
  } catch (error) {
    return error instanceof SyntaxError ? invalid() : json({error:'Não foi possível calcular a refeição.'},503);
  }
}
