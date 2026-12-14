type SearchOption = {label: string; disabled?: boolean};
const normalized = (label:string) => label.normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR').trim();

export function nextEnabled(options:readonly SearchOption[], current:number, direction:1|-1):number {
  const size=options.length;
  for(let step=1;step<=size;step++) {
    const base=current<0 && direction<0 ? 0 : current;
    const index=(base+direction*step+size)%size;
    if (!options[index].disabled) return index;
  }
  return -1;
}
export function typeahead(options:readonly SearchOption[], prefix:string, current:number):number {
  const criteria=normalized(prefix);
  if(!criteria) return -1;
  for(let step=1;step<=options.length;step++) {
    const index=((current+step)%options.length+options.length)%options.length;
    if (!options[index].disabled && normalized(options[index].label).startsWith(criteria)) return index;
  }
  return -1;
}
