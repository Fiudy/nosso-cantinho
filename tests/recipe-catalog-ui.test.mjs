import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalogMatches, dailyRecipePicks, scaledIngredient, dedupeExternalRecipes } from '../src/lib/recipe-catalog-ui.ts';

const groups = ['Café da manhã','Almoço','Jantar','Lanche','Sobremesa'];
const recipes = groups.flatMap(tag=>Array.from({length:8},(_,i)=>({title:`${tag} ${i}`, tag,time:'20 min',ingredients:['1 xícara de feijão cozido']})));

test('Home picks are deterministic, no duplicates, different on the next day and diversify groups',()=>{
  const a=dailyRecipePicks(recipes, new Date('2026-12-14T03:00Z'));
  assert.equal(a.length,4);
  assert.equal(new Set(a.map(r=>r.tag)).size,4);
  assert.deepEqual(a,dailyRecipePicks(recipes, new Date('2026-12-14T19:00Z')));
  assert.notDeepEqual(a,dailyRecipePicks(recipes, new Date('2026-12-15T03:00Z')));
});

test('catalog can intersect accent-insensitive keywords, meal categories and up to 20 minutes',()=>{
  const recipe={title:'Salada brasileira',tag:'Almoço',time:'20 min',ingredients:['1 xícara de feijão cozido']};
  assert.ok(catalogMatches(recipe,'FEIJAO salada','Almoço',true));
  assert.ok(!catalogMatches(recipe,'FEIJAO','Lanche',false));
  assert.ok(!catalogMatches({...recipe,time:'25 min'},'','Todas',true));
});

test('portion conversion only scales explicit leading quantities, not undefined seasonings or ranges',()=>{
  assert.equal(scaledIngredient('1½ xícara de arroz',3,2),'2,25 xícara de arroz');
  assert.equal(scaledIngredient('1/2 xícara de arroz',1,2),'0,25 xícara de arroz');
  assert.equal(scaledIngredient('1,5 kg de tomate',4,2),'3 kg de tomate');
  assert.equal(scaledIngredient('3 a 4 tomates',4,2),'3 a 4 tomates');
  assert.equal(scaledIngredient('Sal a gosto',4,2),'Sal a gosto');
  assert.equal(scaledIngredient('½ xícara de arroz',2,2),'½ xícara de arroz');
});

test('dedupes external titles/IDs without losing unique dishes',()=>{
  assert.deepEqual(dedupeExternalRecipes([{id:'1',title:'Salmão'},{id:'2',title:'SALMAO'},{id:'1',title:'alternate'},{id:'3',title:'Beans'}]).map(r=>r.id),['1','3']);
});
