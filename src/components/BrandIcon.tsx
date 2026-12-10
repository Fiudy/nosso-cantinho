import Image from 'next/image';

export type BrandIconName = 'water' | 'recipes' | 'heart' | 'cart' | 'profile' | 'bell' | 'habits';
export function BrandIcon({ name, size = 30 }: { name: BrandIconName; size?: number }) {
  return <Image className="nc-brand-icon" src={`/assets/brief/icon-${name}.webp`} width={size} height={size} alt="" />;
}
