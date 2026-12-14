export type BrandIconName = 'home' | 'water' | 'recipes' | 'heart' | 'cart' | 'profile' | 'bell' | 'habits' | 'security';

const palette = {
  rose: '#bd4961',
  blush: '#f3b1b3',
  cream: '#fff3dd',
  honey: '#edaf5e',
  mint: '#a8c7aa',
  lagoon: '#9bd0d9',
  ink: '#5a343b',
} as const;

export function BrandIcon({ name, size = 30 }: { name: BrandIconName; size?: number }) {
  const { rose, blush, cream, honey, mint, lagoon, ink } = palette;
  return (
    <svg className="nc-brand-icon" width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {name === 'home' && <>
          <path fill={cream} d="M6.5 14v11.5q0 1.5 1.5 1.5h16q1.5 0 1.5-1.5V14L16 6z" />
          <path fill={rose} d="M3.5 14.5 15 4.8a1.6 1.6 0 0 1 2 0l11.5 9.7-2.7 3L16 9.2l-9.8 8.3z" />
          <path fill={blush} d="M16 23.4c-6-3.7-3.1-7.1 0-4.9 3.1-2.2 6 1.2 0 4.9z" />
        </>}
        {name === 'water' && <>
          <path fill={lagoon} d="M15.8 3.7C13 8.9 7.7 14.9 7.7 19.9a8.3 8.3 0 1 0 16.6 0c0-5-5.3-11-8.1-16.2a.22.22 0 0 0-.4 0z" />
          <path stroke="#255e70" d="M11.8 19.6c0 2.3 1.3 3.9 3.1 4.3" />
          <path stroke="#255e70" d="M23.8 7h5m-2.5-2.5v5" />
        </>}
        {name === 'recipes' && <>
          <path fill={cream} d="M6 15.5a10 10 0 0 1 20 0z" />
          <path d="M16 5.5v-2m-2 0h4M10 13c.5-1.5 1.5-2.8 3-3.5" />
          <path fill={honey} d="M3.5 16h25l-2 4H5.5z" />
          <path d="M8 25h16" />
          <path fill={mint} d="M19 26c3.4-4.3 6-4.6 8.2-3.8-1.3 2.9-4 4.1-8.2 3.8z" />
        </>}
        {name === 'heart' && <>
          <path fill={rose} d="M16 27C9.5 23.3 4 18 4 12.8A6.4 6.4 0 0 1 16 9.7a6.4 6.4 0 0 1 12 3.1C28 18 22.5 23.3 16 27z" />
          <path stroke={cream} d="M8 13c.1-1.8 1.3-3 3.2-3.2" />
        </>}
        {name === 'cart' && <>
          <path fill={mint} d="M17 11c0-5.7 3.6-8 8.1-7-1 4.5-4 6.9-8.1 7z" />
          <path fill={cream} d="M9 14v-3a6.2 6.2 0 0 1 12.4 0v3z" />
          <path fill={honey} d="m4.8 13 2 10.4a3 3 0 0 0 3 2.5h12.4a3 3 0 0 0 3-2.5l2-10.4z" />
          <path d="M11 18l1 4m4-4v4m5-4-1 4" />
        </>}
        {name === 'profile' && <>
          <path fill={blush} d="M5.5 26.5v-2a8 8 0 0 1 8-8h5a8 8 0 0 1 8 8v2z" />
          <circle cx="16" cy="10.5" r="6" fill={cream} />
          <path fill={rose} d="M16 24.2c-4.1-2.4-2.2-4.7 0-3.3 2.2-1.4 4.1.9 0 3.3z" />
        </>}
        {name === 'bell' && <>
          <path fill={honey} d="M6 22c2.2-2.4 2.7-4.8 2.7-8.5a7.3 7.3 0 0 1 14.6 0c0 3.7.5 6.1 2.7 8.5z" />
          <path d="M16 6V4m-3.5 21a3.7 3.7 0 0 0 7 0M4.5 9l1.7 1.6m21.3-1.6-1.7 1.6" />
          <path stroke={cream} d="M12 15v-1.7a4 4 0 0 1 2.4-3.7" />
        </>}
        {name === 'habits' && <>
          <path fill={mint} d="M9.4 23.5c-4.1-3.7-3.1-9.6 5-13.3 2.7 6.7.5 11.4-5 13.3zM15.3 15.6c.8-6 5-8.7 12-7.6-.8 6.3-6.3 9.8-12 7.6z" />
          <path d="M7 28c3.2-7.1 8.1-12.4 15.1-16.4" />
        </>}
        {name === 'security' && <>
          <path d="M10.5 14v-4a5.5 5.5 0 0 1 11 0v4" />
          <rect fill={blush} x="6.5" y="13" width="19" height="14" rx="4.5" />
          <path d="M14.2 19.6a1.8 1.8 0 1 1 3.6 0c0 .8-.5 1.4-1.8 2v1.7" />
        </>}
      </g>
    </svg>
  );
}
