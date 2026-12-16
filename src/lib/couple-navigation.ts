const origins = { inicio: '/', agua: '/agua', perfil: '/perfil' } as const;
export type CoupleOrigin = keyof typeof origins;

export function coupleHref(origin: CoupleOrigin) {
  return `/casal?de=${origin}`;
}

export function coupleBack(origin: string | null) {
  return origin === 'agua' || origin === 'perfil' ? origins[origin] : origins.inicio;
}
