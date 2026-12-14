import { memo } from 'react';
import { recipeArtworkUrl } from '@/lib/recipe-art';

export const RecipeArtwork = memo(function RecipeArtwork({recipe}: {
  recipe:{title:string;tag?:string;image?:string;ingredients?:readonly string[]};
}) {
  // Small generated vector artwork is an inline data image, not a remote URL.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="nc-recipe-dish-art" src={recipeArtworkUrl(recipe)} alt="" width={320} height={220} loading="lazy" decoding="async" />;
});
