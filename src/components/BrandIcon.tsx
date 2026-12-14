import { useId } from 'react';

export type BrandIconName = 'home' | 'water' | 'recipes' | 'heart' | 'cart' | 'profile' | 'bell' | 'habits' | 'security';

const colors: Record<BrandIconName, [string,string,string,string]> = {
  home: ['#fff1e8','#f1c9c1','#7b2441','#e38b96'],
  water: ['#f2fcff','#c2e4ea','#175364','#77baca'],
  recipes: ['#fff4e8','#f6d9ad','#824529','#e9a260'],
  heart: ['#fff1f2','#f3c9d4','#892f55','#e891a8'],
  cart: ['#fff2e7','#f3d4bc','#7b422f','#d89062'],
  profile: ['#fff2ef','#edcad2','#7c3051','#d68ba1'],
  bell: ['#fff7df','#efd79a','#77501d','#e5b850'],
  habits: ['#f5f7e9','#d4e3bd','#405a35','#9cb773'],
  security: ['#f6f1fd','#ddd2ed','#583c72','#b49acb'],
};

export function BrandIcon({ name, size = 30 }: { name: BrandIconName; size?: number }) {
  const id = 'cantinho-' + useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [light, shadow, ink, fill] = colors[name];
  return <svg className="nc-brand-icon" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" fill="none">
    <defs><linearGradient id={id} x1="3" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse"><stop stopColor={light} /><stop offset="1" stopColor={shadow}/></linearGradient></defs>
    <rect x="1.8" y="2" width="28.4" height="28.2" rx="9" fill={`url(#${id})`} stroke={ink} strokeOpacity=".14" />
    <path d="M6 8.1C7.7 5.7 10 5 13 5" stroke="#fff" strokeWidth="1.25" strokeLinecap="round" opacity=".95"/>
    <path d="M25.2 7.5v3.4m-1.7-1.7h3.4" stroke={ink} strokeOpacity=".6" strokeWidth="1" strokeLinecap="round"/>
    <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {name === 'home' && <><path d="M8.7 15.2 16 9.4l7.3 5.8v7.4a1.7 1.7 0 0 1-1.7 1.7H10.4a1.7 1.7 0 0 1-1.7-1.7z" fill={light}/><path d="M7.1 15.6 16 8.4l8.9 7.2M19.7 11.3v-2h2v3.6"/><path d="M16 21.5c-3.7-2.1-3.5-4.5-1.7-4.7.7-.1 1.4.3 1.7.8.3-.5 1-.9 1.7-.8 1.8.2 2 2.6-1.7 4.7Z" fill={fill} strokeWidth="1"/></>}
      {name === 'water' && <><path d="M16 8c2.5 4 6.6 8 6.6 11.3a6.6 6.6 0 0 1-13.2 0C9.4 16 13.5 12 16 8Z" fill={fill}/><path d="M12.8 19.1c0 1.6.9 2.9 2.5 3.5" stroke={light} strokeWidth="2"/><path d="M22.5 10.8l.7 2.1 2.2.7-2.2.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1Z" fill={light} strokeWidth=".9"/></>}
      {name === 'recipes' && <><path d="M11 20.2v-3c-3.8-.6-4-5.4-.8-6.1.9-.2 1.7 0 2.3.4.2-2 1.8-3.3 3.5-3.3 1.9 0 3.3 1.2 3.6 3.1.6-.3 1.4-.5 2.2-.2 3.2.8 3 5.4-.8 6.1v3z" fill={light}/><path d="M11 20.2h10v3.5H11z" fill={fill}/><path d="M14 16.8v1.2m4-1.2v1.2"/><path d="m14.8 22 1.2.8 1.2-.8" strokeWidth=".9"/></>}
      {name === 'heart' && <><path d="M16 23.8c-4.2-2.8-8-6.1-8-9.7a4.1 4.1 0 0 1 8-1.4 4.1 4.1 0 0 1 8 1.4c0 3.6-3.8 6.9-8 9.7Z" fill={fill}/><path d="M10.5 14.1c.1-1.3 1-2.2 2.2-2.2" stroke={light} strokeWidth="1.8"/><path d="M14.2 18.4c.7.9 2.4.9 3.2 0" strokeWidth=".85"/></>}
      {name === 'cart' && <><path d="M9.2 14.5h13.6l-1.6 8H11z" fill={fill}/><path d="M12.2 14.5c0-3.2 1.6-5 3.8-5s3.8 1.8 3.8 5"/><path d="M8.2 14.5h15.6M13.2 17.9l.4 2.1m2.4-2.1v2.2m2.8-2.2-.4 2.1"/><path d="M11.7 12.1c-1.6.1-2.5-.6-2.7-2.6 1.7-.1 2.6.9 2.7 2.6Z" fill="#c5d3a7" strokeWidth="1"/></>}
      {name === 'profile' && <><circle cx="16" cy="12.4" r="3.7" fill={light}/><path d="M8.8 23.6v-1.2c0-3.4 3.3-5.4 7.2-5.4s7.2 2 7.2 5.4v1.2z" fill={fill}/><path d="m14.3 20.4 1.7 1.4 1.7-1.4" stroke={light}/></>}
      {name === 'bell' && <><path d="M9.4 21.4h13.2c-1.4-1.7-1.8-2.8-1.8-5.5 0-3.5-2-5.5-4.8-5.5s-4.8 2-4.8 5.5c0 2.7-.4 3.8-1.8 5.5Z" fill={fill}/><path d="M15 9.5a1 1 0 0 1 2 0m-2.8 13.5a1.9 1.9 0 0 0 3.6 0m-4.1-7c0-1.4.5-2.3 1.5-2.7" /><path d="M8.1 12.6l-1.2-.9m18.2 0-1.2.9" strokeWidth="1.15"/></>}
      {name === 'habits' && <><path d="M11.2 21.7c-3.1-5.9 1.1-10.9 11-11.2-.3 9.2-5.1 13.1-10.4 11.6" fill={fill}/><path d="M9.5 24c2.4-5.1 5-7.3 8.6-9.5m-4.2 4V16m2.1 2.3 2.5.1" strokeWidth="1.2"/></>}
      {name === 'security' && <><path d="M16 8.5c2.1 1.5 4.3 2.1 6.2 2.3v5.1c0 3.3-2.6 6.4-6.2 8.3-3.6-1.9-6.2-5-6.2-8.3v-5.1c1.9-.2 4.1-.8 6.2-2.3Z" fill={fill}/><path d="m13.3 16.3 1.9 1.8 3.6-4" stroke={light} strokeWidth="2"/></>}
    </g>
  </svg>;
}
