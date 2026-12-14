'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronsUpDown } from 'lucide-react';
import { nextEnabled, typeahead } from '@/lib/select-interaction';

type SelectOption<T extends string> = {value:T; label:string; disabled?:boolean; group?:string};

export function CantinhoSelect<T extends string>({
  label,value,onValueChange,options,required=false,disabled=false,hideLabel=false,
  placeholder='Escolher…',name,
}:{
  label:string; value:T; onValueChange:(value:T)=>void; options:readonly SelectOption<T>[];
  placeholder?:string; required?:boolean; disabled?:boolean; hideLabel?:boolean; name?:string;
}) {
  const id=useId();
  const trigger=useRef<HTMLButtonElement>(null);
  const list=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState(false);
  const [active,setActive]=useState(-1);
  const [invalid,setInvalid]=useState(false);
  const [position,setPosition]=useState<CSSProperties>();
  const prefix=useRef({text:'',time:0});
  const selected=options.findIndex(option=>option.value===value);
  const hasEmpty=options.some(option=>option.value==='');
  const expanded=open&&!disabled&&options.length>0;
  const optionId=(index:number)=>id+'-option-'+index;

  useEffect(()=>{
    if(!expanded) return;
    const place=()=>{
      const rect=trigger.current?.getBoundingClientRect();
      if(!rect) return;
      const viewport=window.visualViewport;
      const leftEdge=viewport?.offsetLeft??0, topEdge=viewport?.offsetTop??0;
      const width=viewport?.width??document.documentElement.clientWidth;
      const height=viewport?.height??window.innerHeight;
      const menuWidth=Math.min(width-24,Math.max(rect.width,252));
      const bottomRoom=topEdge+height-rect.bottom-14, topRoom=rect.top-topEdge-14;
      const above=bottomRoom<220&&topRoom>bottomRoom;
      setPosition({
        left:Math.max(leftEdge+12,Math.min(rect.left,leftEdge+width-menuWidth-12)),
        width:menuWidth,maxHeight:Math.max(0,Math.min(316,above?topRoom:bottomRoom)),
        ...(above?{bottom:window.innerHeight-rect.top+6}:{top:rect.bottom+6}),
      });
    };
    const outside=(event:PointerEvent|FocusEvent)=>{
      if(event.target instanceof Node && !trigger.current?.contains(event.target)&&!list.current?.contains(event.target)) setOpen(false);
    };
    const onScroll=(event:Event)=>{
      if(!(event.target instanceof Node)||!list.current?.contains(event.target)) place();
    };
    place();
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    window.addEventListener('resize',place);
    window.addEventListener('scroll',onScroll,{capture:true,passive:true});
    window.visualViewport?.addEventListener('resize',place);
    window.visualViewport?.addEventListener('scroll',place);
    return ()=>{
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
      window.removeEventListener('resize',place);
      window.removeEventListener('scroll',onScroll,true);
      window.visualViewport?.removeEventListener('resize',place);
      window.visualViewport?.removeEventListener('scroll',place);
    };
  },[expanded]);

  useEffect(()=>{
    if(!expanded||active<0||!position) return;
    const item=list.current?.querySelector<HTMLElement>('[data-active=true]');
    if(!item||!list.current) return;
    const a=item.getBoundingClientRect(), b=list.current.getBoundingClientRect();
    if(a.top<b.top) list.current.scrollTop-=b.top-a.top+5;
    if(a.bottom>b.bottom) list.current.scrollTop+=a.bottom-b.bottom+5;
  },[active,expanded,position]);

  function show(direction:1|-1=1) {
    prefix.current={text:'',time:0};
    setPosition(undefined);
    setActive(selected>=0&&!options[selected].disabled?selected:nextEnabled(options,-1,direction));
    setOpen(true);
  }

  function commit(index:number) {
    const option=options[index];
    if(!option||option.disabled) return;
    setInvalid(false);
    onValueChange(option.value);
    setOpen(false);
    trigger.current?.focus({preventScroll:true});
  }

  function handleKey(event:KeyboardEvent<HTMLButtonElement>) {
    const key=event.key;
    if(key==='Tab') {setOpen(false);return;}
    if(key==='Escape'&&expanded) {event.preventDefault();event.stopPropagation();setOpen(false);return;}
    if(key==='ArrowDown'||key==='ArrowUp') {
      event.preventDefault();
      const direction=key==='ArrowDown'?1:-1;
      if(!expanded) show(direction);
      else setActive(nextEnabled(options,active,direction));
      return;
    }
    if(expanded&&(key==='Home'||key==='End')) {
      event.preventDefault();setActive(nextEnabled(options,-1,key==='Home'?1:-1));return;
    }
    if(expanded&&(key==='Enter'||(key===' '&&(!prefix.current.text||Date.now()-prefix.current.time>650)))) {
      event.preventDefault();if(active>=0) commit(active);return;
    }
    if(key.length!==1||(!expanded&&key===' ')||event.altKey||event.ctrlKey||event.metaKey||event.nativeEvent.isComposing) return;
    event.preventDefault();
    const now=Date.now();
    const text=now-prefix.current.time>650?'':prefix.current.text;
    const repeated=text===key;
    const term=repeated?key:text+key;
    const current=expanded?active:selected;
    const index=typeahead(options,term,term.length>1?current-1:current);
    if(!expanded) show();
    prefix.current={text:term,time:now};
    if(index>=0) setActive(index);
  }

  // Adjacent groups stay in input order; callers can group longer lists without role or keyboard changes.
  const groups: {name?:string; indexes:number[]}[]=[];
  options.forEach((option,index)=>{
    if(groups[groups.length-1]?.name===option.group&&groups.length>0) groups[groups.length-1].indexes.push(index);
    else groups.push({name:option.group,indexes:[index]});
  });
  function renderOption(index:number) {
    const option=options[index];
    return (
      <div key={option.value} id={optionId(index)} role="option" aria-selected={option.value===value} aria-disabled={option.disabled||undefined}
        className="cantinho-select-option" data-active={active===index}
        onPointerMove={event=>{if(event.pointerType==='mouse'&&!option.disabled) setActive(index);}}
        onClick={()=>commit(index)}>
        <span>{option.label}</span>{option.value===value&&<Check size={17} aria-hidden="true"/>}
      </div>
    );
  }

  return (
    <div className="cantinho-select">
      <span id={id+'-label'} className={hideLabel?'cantinho-select-sr':'cantinho-select-label'}>{label}</span>
      <button ref={trigger} type="button" className="cantinho-select-trigger" role="combobox" aria-haspopup="listbox"
        aria-labelledby={id+'-label'} aria-expanded={expanded} aria-controls={position&&expanded?id+'-list':undefined}
        aria-activedescendant={position&&expanded&&active>=0&&active<options.length?optionId(active):undefined}
        aria-required={required||undefined} aria-invalid={invalid||undefined} aria-describedby={invalid?id+'-error':undefined}
        disabled={disabled||options.length===0} onKeyDown={handleKey}
        onClick={()=>{if(expanded) setOpen(false); else show();}}>
        <span data-placeholder={selected<0||value===''}>{options[selected]?.label??placeholder}</span>
        <ChevronsUpDown size={18} aria-hidden="true"/>
      </button>
      {(required||name)&&
        <select className="cantinho-select-native" aria-hidden="true" tabIndex={-1} value={value} required={required} name={name}
          disabled={disabled} onChange={event=>{
            const option=options.find(item=>item.value===event.currentTarget.value);
            if(option&&!option.disabled) {setInvalid(false);onValueChange(option.value);}
          }}
          onInvalid={event=>{event.preventDefault();setInvalid(true);trigger.current?.focus();}}>
          {!hasEmpty&&<option value="">{placeholder}</option>}
          {options.map(option=><option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
        </select>}
      {invalid&&<span id={id+'-error'} className="cantinho-select-error" role="alert">Escolha uma opção para continuar.</span>}
      {expanded&&position&&createPortal(
        <div ref={list} id={id+'-list'} className="cantinho-select-popover" role="listbox" aria-labelledby={id+'-label'} style={position}
          onMouseDown={event=>event.preventDefault()}>
          {groups.map((group,index)=>group.name?
            <div key={index} role="group" aria-label={group.name}>
              <div className="cantinho-select-group" aria-hidden="true">{group.name}</div>
              {group.indexes.map(renderOption)}
            </div>:group.indexes.map(renderOption))}
        </div>,document.body,
      )}
    </div>
  );
}
