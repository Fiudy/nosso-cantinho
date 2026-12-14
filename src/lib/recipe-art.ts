type ArtInput = {title:string;tag?:string;image?:string;ingredients?:readonly string[]};
type Shape = 'leaf'|'bean'|'grain'|'berry'|'cube'|'ring'|'banana'|'slice'|'meat'|'fish'|'shroom'|'ribbon'|'speck'|'egg'|'shrimp';
type Ingredient = {pattern:RegExp; shape:Shape; colors:readonly [string,string,string]};
const ingredients: Ingredient[] = [
  {pattern:/camarao/,shape:'shrimp',colors:['#e78665','#bd5946','#ffc5a1']},
  {pattern:/sardinha|atum|peixe|pescada|salmao|pirarucu|tambaqui|tilapia|merluza/,shape:'fish',colors:['#f3ab83','#954f46','#ffd3a9']},
  {pattern:/frango|sobrecoxa|galinha/,shape:'meat',colors:['#b87947','#75402b','#e8a872']},
  {pattern:/carne|lombo|bife|porco|linguica|figado|costelinha|patinho|acém|charque/,shape:'meat',colors:['#a46149','#64352f','#d88c64']},
  {pattern:/quiabo|maxixe/,shape:'ring',colors:['#89a455','#48653b','#c7d686']},
  {pattern:/ervilha|milho/,shape:'grain',colors:['#e8bc56','#9b7137','#fff1aa']},
  {pattern:/feijao|lentilha|grao.de.bico/,shape:'bean',colors:['#9e6250','#60352f','#d6a272']},
  {pattern:/arroz|quinoa|trigo|pao|canjiquinha|aveia|flocao|farofa|farinha|polenta|cuscu[z]/,shape:'grain',colors:['#ead295','#ad8750','#fcf0bb']},
  {pattern:/abobora|jerimum|cenoura|batata.doce|manga|mamao/,shape:'cube',colors:['#e78b44','#b25b38','#ffd183']},
  {pattern:/aipim|mandioca|inhame|batata|mandioquinha|ricota|queijo|requeijao|mucarela|tofu|palmito|coalho/,shape:'cube',colors:['#e7c69a','#ad8657','#fff2c8']},
  {pattern:/beterraba|repolho.roxo|cebola.roxa/,shape:'cube',colors:['#b7647c','#743b59','#e9a9b9']},
  {pattern:/tomate|pimentao.vermelho|goiaba/,shape:'ring',colors:['#e2765b','#a94841','#ffb687']},
  {pattern:/pepino|abobrinha|berinjela|jilo|chuchu|pimentao/,shape:'ring',colors:['#a7b475','#5d733f','#e7e8b2']},
  {pattern:/banana/,shape:'banana',colors:['#f9d98f','#ca9b51','#fff0b8']},
  {pattern:/morango|amora|uva|framboesa|jabuticaba|guarana|acai/,shape:'berry',colors:['#c45b73','#843c5d','#f1a2a0']},
  {pattern:/abacaxi|laranja|limao|caju|acerola|maracuja|maca|pera/,shape:'slice',colors:['#eeb95e','#ae7449','#ffe5a1']},
  {pattern:/cogumelo|shimeji|shiitake/,shape:'shroom',colors:['#c69b79','#795649','#f3d3aa']},
  {pattern:/macarrao|talharim|espaguete|penne/,shape:'ribbon',colors:['#e9c47c','#b48a54','#fff0be']},
  {pattern:/couve|rucula|alface|agriao|espinafre|brocolis|coentro|jambu|vinagreira|ora.pro.nobis|hortela|salsinha|manjericao|folhas/,shape:'leaf',colors:['#779355','#49663b','#b6c87a']},
  {pattern:/ovo/,shape:'egg',colors:['#fff1d3','#c7a97c','#efaf40']},
  {pattern:/chocolate|cacau|cafe|rapadura/,shape:'speck',colors:['#7c4b38','#4e352b','#b28161']},
  {pattern:/coco|castanha|amendoim|gergelim|nozes|cacau|canela/,shape:'speck',colors:['#d1a16c','#865838','#f7d6a4']},
];
const fallback: Ingredient = {pattern:/^$/,shape:'cube',colors:['#e4a872','#a57646','#ffe2aa']};
const neutral: Ingredient = {pattern:/^$/,shape:'grain',colors:['#eed49d','#ba9054','#fff0bd']};
const garnish: Ingredient = {pattern:/^$/,shape:'leaf',colors:['#769356','#4e693c','#a9c674']};
const scenes = [
 ['#e5bcb0','#e7a993','#f5debf','#855749'],['#d9c5a3','#d2ace0','#f4e8ca','#855c55'],
 ['#b9c5a1','#a8be92','#f1e4ba','#627651'],['#d6a99e','#c68083','#fbe3c7','#714553'],
 ['#b9cdd0','#93b4c0','#f8e8d2','#557886'],['#e4c791','#d6a657','#f7e8bf','#886744'],
 ['#e4b3a0','#c99585','#f8debc','#965b52'],['#bac7a1','#cfc88f','#f9e7ca','#627d4f'],
] as const;
const normalize = (text:string) => text.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function seedFor(text:string) {
 let h=2166136261;
 for (const c of text) h=Math.imul(h^c.charCodeAt(0),16777619);
 return h>>>0;
}
const f=(n:number)=>Math.round(n*10)/10;

export function inferRecipeArtwork(recipe:ArtInput) {
 const title=normalize(recipe.title);
 const refs=[...ingredients.filter(x=>x.pattern.test(title))];
 for (const item of recipe.ingredients??[]) {
   const entry=ingredients.find(x=>x.pattern.test(normalize(item)));
   if(entry&&!refs.includes(entry)) refs.push(entry);
 }
 const format = /batida|vitamina|suco|smoothie|refresco|bebida|agua de|cha gelado/.test(title)?'glass'
  : /copinho|mousse|pave|pudim|creme gelado|manjar|ta[cç]a/.test(title)?'dessert'
  : /sanduiche|torrad|beiju|tapioca|crepioca|panqueca|biscoito|toast|bolo|pao |wrap|bolinho|quibe|queijadinha|broa/.test(title)?'board'
  : /sopa|caldo|ensopado|muc[uú]nza|mingau|tigela|bowl|cux[aá]|mole|cremoso|bob[oó]|vatap[aá]|salada/.test(title)?'bowl'
  : 'plate';
 return {format, refs:refs.length>=2?refs.slice(0,4):[refs[0]??fallback,refs[0]?.shape==='grain'?fallback:neutral], seed:seedFor(title)};
}

function shapeMarkup(ingredient:Ingredient) {
 const [c,d,l]=ingredient.colors;
 let art:string;
 switch(ingredient.shape){
  case 'leaf': art=`<path fill="${c}" stroke="${d}" stroke-width=".55" d="M-7 4Q-11-7 6-8Q12 3-7 4Z"/><path fill="none" stroke="${l}" stroke-width=".8" d="M-9 6Q-2-2 6-6M-4 1L-6-3M0-2L4 0"/>`;break;
  case 'bean': art=`<path fill="${c}" stroke="${d}" stroke-width=".65" d="M-8-1C-7-9 4-8 8-4C11 1 4 7-2 6C-6 6-8 3-8-1Z"/><path fill="none" stroke="${l}" stroke-width="1.2" d="M-4-2Q0-5 4-3"/>`;break;
  case 'grain': art=`<ellipse rx="6" ry="2.4" fill="${c}" stroke="${d}" stroke-width=".42"/><path d="M-3-.65h4" stroke="${l}" stroke-width=".65"/>`;break;
  case 'berry': art=`<path d="M-5-5Q0-8 7-4Q10 4 2 8Q-5 6-8-1Z" fill="${c}" stroke="${d}" stroke-width=".8"/><path d="M-4-3l2 1m4 1h2m-7 4h1m4 2h2" stroke="${l}" stroke-width=".8"/><path d="M-4-5l4-3 3 2" fill="#779052"/>`;break;
  case 'cube': art=`<path d="M-8-4L1-7 8-3 8 4 0 8-8 5Z" fill="${c}" stroke="${d}" stroke-width=".6"/><path d="M-8-4L1-7 8-3 0 1Z" fill="${l}"/><path d="M0 1v7l8-4v-7Z" fill="${d}" opacity=".25"/>`;break;
  case 'ring': art=`<ellipse rx="7.5" ry="6.2" fill="${c}" stroke="${d}" stroke-width=".8"/><ellipse rx="4.8" ry="3.8" fill="${l}" opacity=".78"/><path stroke="${d}" stroke-width=".8" d="M-3-1l1 1m4-3v1m1 3l1 1M0 1v1"/>`;break;
  case 'banana': art=`<path fill="${c}" stroke="${d}" stroke-width=".65" d="M-6-4Q0-8 7-4L8 1Q6 7 0 7L-7 4Z"/><ellipse fill="${l}" rx="5.8" ry="4.4"/><path d="M-1-1h2m-1 2h2" stroke="${d}" stroke-width=".65"/>`;break;
  case 'slice': art=`<path d="M-8-4Q0 9 9-5Z" fill="${c}" stroke="${d}" stroke-width=".75"/><path d="M-7-4Q0 5 7-5m-8 1-2 3m5-3 2 3" fill="none" stroke="${l}" stroke-width="1"/>`;break;
  case 'meat': art=`<path d="M-10-2Q-7-8 4-6Q12-5 10 2Q8 8-3 7Q-12 5-10-2Z" fill="${c}" stroke="${d}" stroke-width=".9"/><path d="M-7-2q3-3 6-2m-3 7q5-2 8-3m-1 3 3-2" stroke="${l}" fill="none" stroke-width=".85"/>`;break;
  case 'fish': art=`<path d="M-11 2Q-7-10 6-6Q14-4 8 2L4 7Q-4 10-11 2Z" fill="${c}" stroke="${d}" stroke-width=".8"/><path d="M-7 0q4-6 10-4m-6 6q4-5 9-4m-5 7 4-4" stroke="${l}" stroke-width="1.1" fill="none"/>`;break;
  case 'shroom': art=`<path d="M-2 0H2L3 7Q0 10-3 7Z" fill="${l}" stroke="${d}" stroke-width=".7"/><path d="M-8 2Q-7-7 0-7Q7-7 9 2Z" fill="${c}" stroke="${d}" stroke-width=".8"/><path d="M-5 1h10" stroke="${l}" stroke-width=".8"/>`;break;
  case 'ribbon': art=`<path d="M-9 4Q-4-8 2 0Q7 6 10-4" stroke="${d}" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M-9 3Q-4-9 2-1Q7 5 10-5" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`;break;
  case 'egg': art=`<path d="M-7-5Q-1-9 5-4Q10 0 7 5Q3 10-4 7Q-10 5-7-5Z" fill="${c}" stroke="${d}" stroke-width=".7"/><circle cx="1" cy="1" r="3.7" fill="${l}"/><ellipse cx="0" cy="0" rx="1.45" ry=".75" fill="#fff0a8"/>`;break;
  case 'shrimp': art=`<path d="M9 2Q-1 12-8 2Q-13-9-1-8Q5-7 7-3L4 0Q1-5-3-3Q-6 0-1 3L5 0Z" fill="${c}" stroke="${d}" stroke-width=".85"/><path d="M-7-2l3 2m2-7v3M1 6V3" stroke="${l}" stroke-width="1" fill="none"/>`;break;
  case 'speck': art=`<path d="M-5-2L0-5 4-2 5 3 0 5-5 2Z" fill="${c}" stroke="${d}" stroke-width=".55"/><path d="M-2-2h4" stroke="${l}" stroke-width=".65"/>`;break;
 }
 return art;
}

export function makeRecipeArtwork(recipe:ArtInput) {
 const {format,refs,seed}=inferRecipeArtwork(recipe);
 let state=seed;
 const random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const [counter,linen,ceramic,accent]=scenes[seed%scenes.length];
 const turn=random()*26-13;
 const key = (ingredient:Ingredient) => 'i'+(ingredient===garnish?'g':refs.indexOf(ingredient));
 const glyph = (ingredient:Ingredient,x:number,y:number,size:number,angle:number) =>
   `<use href="#${key(ingredient)}" transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)}) scale(${f(size)})"/>`;
 const shapes=[...refs,garnish].map(ingredient=>`<g id="${key(ingredient)}">${shapeMarkup(ingredient)}</g>`).join('');
 const shadow=`<ellipse cx="166" cy="126" rx="103" ry="72" fill="#432c25" opacity=".18"/>`;
 const ware=format==='board'?
  `<rect x="62" y="47" width="198" height="119" rx="20" fill="#8a5b46"/><rect x="58" y="43" width="198" height="119" rx="20" fill="#b5825b" stroke="#765144" stroke-width="2"/><rect x="66" y="50" width="180" height="104" rx="15" fill="#c89a6f" stroke="#e1b181" stroke-width="2"/><path d="M77 83q75-10 153 1M75 118q67-15 155 0" stroke="#a97450" fill="none" opacity=".34"/>`
  :format==='glass'?
  `<ellipse cx="162" cy="151" rx="52" ry="18" fill="#eae1c6" stroke="#735e55" stroke-width="2"/><path d="M110 56h102l-15 92q-34 16-72 0z" fill="#ffefd0" stroke="#9b705a" stroke-width="2"/><path d="M116 81h90l-11 60q-32 14-68 0z" fill="${refs[0]?.colors[0]??'#e9ad77'}"/><path d="M124 83l9 53m6-49 4 48" stroke="#fff5e1" stroke-width="2.4" opacity=".75"/><ellipse cx="161" cy="56" rx="51" ry="12" fill="#f9dbac" stroke="#906557" stroke-width="2"/><path d="M174 65l12-36 7-5" stroke="${accent}" stroke-width="4" fill="none" stroke-linecap="round"/>`
  :format==='dessert'?
  `<ellipse cx="161" cy="144" rx="58" ry="17" fill="#f6e6c7" stroke="#9e7964" stroke-width="1.8"/><path d="M161 116v25M137 142h48" stroke="#b6947b" stroke-width="4" stroke-linecap="round"/><path d="M105 66q7 52 55 54q51 0 57-54z" fill="#efdabb" stroke="#a87a66" stroke-width="2"/><ellipse cx="161" cy="66" rx="56" ry="25" fill="${refs[0]?.colors[2]??'#edcdb1'}" stroke="#a87a66" stroke-width="2"/>`
  :`<ellipse cx="161" cy="105" rx="100" ry="77" fill="${ceramic}" stroke="${accent}" stroke-width="2.5"/><ellipse cx="161" cy="103" rx="${format==='bowl'?83:89}" ry="${format==='bowl'?63:65}" fill="#f7e8c8" stroke="${accent}" stroke-width="1.5" opacity=".9"/><ellipse cx="161" cy="104" rx="72" ry="53" fill="${format==='bowl'?(refs[0]?.colors[2]??'#e5b57e'):'#f9ecca'}" stroke="#d5b68e"/>`;

 let food='';
 if(format==='board'){
   const [filling,garnishFood]=refs;
   const oval=/tapioca|beiju|crepioca|panqueca|biscoito|bolinho/.test(normalize(recipe.title));
   for(let i=0;i<2;i++){
    const cx=137+i*53, cy=105-i*6;
    food+=`<g transform="rotate(${i===0?-19:12},${cx},${cy})">${oval?`<ellipse cx="${cx}" cy="${cy}" rx="42" ry="30" fill="#a9693d"/><ellipse cx="${cx}" cy="${cy-4}" rx="41" ry="28" fill="#e4ba78" stroke="#b3814f" stroke-width="1.4"/>`:`<rect x="${cx-35}" y="${cy-27}" width="70" height="58" rx="16" fill="#a96d44"/><path d="M${cx-30} ${cy-15}q7-14 30-11q26-2 31 14v27q0 10-12 10h-37q-13 0-13-12z" fill="#e9c088" stroke="#b98652" stroke-width="1.5"/>`}`;
    for(let k=0;k<12;k++){const a=random()*Math.PI*2,m=random()*22;
      food+=glyph(refs[k%2]??filling,cx+Math.cos(a)*m,cy+Math.sin(a)*m*.64,.52+random()*.55,random()*360);
    }
    food+='</g>';
    food+=glyph(garnishFood,cx+(i?38:-35),cy+27,1.12,random()*80);
   }
 }else if(format==='dessert'||format==='glass'){
   const yc=format==='glass'?54:64;
   for(let i=0;i<13;i++){const a=random()*Math.PI*2,m=9+random()*(format==='glass'?26:39);
    food+=glyph(refs[i%refs.length],160+Math.cos(a)*m,yc+Math.sin(a)*m*(format==='glass'?.26:.43),.62+random()*.66,random()*345);
   }
   food+=glyph(refs[0],202,format==='glass'?51:73,1.22,-22);
 }else{
   const centers=format==='bowl'?[[135,92],[183,121],[130,130],[185,79]]:[[130,89],[183,118],[128,123],[189,81]];
   const sauce=refs[0].colors[2];
   food+=`<path fill="${sauce}" opacity=".65" d="M99 98q-3-26 30-36q29-9 53 1q33-7 42 22q18 22 4 40q-9 21-41 21q-19 14-47 7q-36-2-43-28q-6-11 2-27z"/><path d="M100 134q42 15 76 8m-70-54q14-18 39-21m47 2q22 4 32 21" fill="none" stroke="#c49463" stroke-width="1.2" opacity=".45"/>`;
   // Larger proteic and roasted pieces sit over a base of small grains and vegetables.
   for(let i=refs.length-1;i>=0;i--){
    const [cx,cy]=centers[i];
    const spec=refs[i], big=/^(fish|meat|egg|shrimp)$/.test(spec.shape);
    const amount=big?7:spec.shape==='grain'?19:11;
    for(let n=0;n<amount;n++){
     const a=random()*Math.PI*2,m=5+random()*(i===0?40:32);
     food+=glyph(spec,cx+Math.cos(a)*m,cy+Math.sin(a)*m*.65,(big?1.34:.67)+random()*(big?1.36:.99),random()*360);
    }
   }
 }
 const featured=refs[0]??fallback;
 // A napkin, one featured ingredient study and cutlery finish each flat-lay composition.
 const still=`<g transform="rotate(${turn},160,110)"><path d="M-15 36L86 11l38 151L25 187z" fill="${linen}" opacity=".86"/><path d="M1 43L90 20M4 51L92 28M16 116L108 94M18 123L110 101M22 137L114 114" stroke="#fff1d8" stroke-width="1.2" opacity=".62"/><g transform="rotate(-12,275,109)" stroke="${accent}" stroke-width="2" fill="#f7e4ba"><path d="M272 92h6l3 70q-6 6-12 0z"/><path d="M271 93l-4-12V61m6 19V61m6 19V61m6 0v20l-5 12" fill="none" stroke-linecap="round"/></g></g>`;
 const study=glyph(featured,random()>.5?270:54,random()>.5?181:37,1.22+random()*.27,random()*140)+glyph(refs.find(x=>x.shape==='leaf')??garnish,241,177,1,.7+random()*90);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220"><defs><pattern id="paper" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="1" r=".52" fill="#6c4b42" opacity=".16"/><circle cx="8" cy="6" r=".43" fill="#fff9e5" opacity=".72"/></pattern>${shapes}</defs><path fill="${counter}" d="M0 0h320v220H0z"/><path fill="url(#paper)" d="M0 0h320v220H0z"/>${still}${shadow}${ware}${food}${study}</svg>`;
}

export const recipeArtworkUrl = (recipe:ArtInput) => 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(makeRecipeArtwork(recipe));
