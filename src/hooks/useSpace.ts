'use client';

import { useEffect, useState } from 'react';
import { watchAccount } from '@/lib/backend/auth';
import { watchSpace } from '@/lib/backend/household';
import type { Space } from '@/lib/backend/household';

export function useSpace(enabled = true) {
  const [state,setState]=useState<{uid:string|null; space:Space|null; loading:boolean; error:boolean}>({uid:null,space:null,loading:enabled,error:false});
  useEffect(()=>{
    if (!enabled) return;
    let stopSpace:(()=>void)|undefined;
    let active=true;
    const stop=watchAccount((uid)=>{
      if (!active) return;
      stopSpace?.();
      setState({uid,space:null,loading:!!uid,error:false});
      if (!uid) return;
      try {
        stopSpace=watchSpace(uid,(space)=>setState({uid,space,loading:false,error:false}),()=>setState({uid,space:null,loading:false,error:true}));
      } catch {setState({uid,space:null,loading:false,error:true});}
    });
    return ()=>{active=false;stop();stopSpace?.();};
  },[enabled]);
  return state;
}
