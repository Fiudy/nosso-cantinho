import Image from 'next/image';
import type { RecipePhoto as Photo } from '@/lib/recipe-photos';

export function RecipePhoto({photo, detail = false}: {photo:Photo; detail?:boolean}) {
  const image = <Image className="nc-recipe-real-photo" src={photo.image} alt="" width={500} height={375}
    sizes={detail ? '(max-width: 560px) 93vw, 520px' : '(max-width: 620px) 44vw, 270px'} unoptimized />;
  if (!detail) return image;
  return <figure className="nc-dish-art-detail nc-recipe-credit-figure">
    {image}
    <figcaption>
      {photo.referenceNote ?? "Foto de referência do prato."} <a href={photo.source} target="_blank" rel="noreferrer">{photo.work} · {photo.author}</a>
      {' · '}<a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
      {' · '}{photo.cropped ? 'Recortada e convertida para WebP.' : 'Redimensionada e convertida para WebP.'}
    </figcaption>
  </figure>;
}
