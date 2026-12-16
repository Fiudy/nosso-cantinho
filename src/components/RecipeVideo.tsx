'use client';

import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { youtubeUrls } from '@/lib/recipe-videos';
import type { CuratedRecipeVideo } from '@/lib/recipe-videos';

export function RecipeVideo({ video }: { video: CuratedRecipeVideo }) {
  const [loaded, setLoaded] = useState(false);
  const urls = youtubeUrls(video.id);
  if (!urls) return null;

  const label = video.note ? 'Vídeo de referência' : 'Vídeo do preparo';
  return <section className="nc-recipe-video" aria-label={label}>
    <h3>{label}</h3>
    <p>{video.title}{video.channel ? ` · ${video.channel}` : ''}</p>
    {video.note && <p>{video.note}</p>}
    {loaded ? <iframe
      ref={(frame) => { frame?.focus(); }}
      src={urls.embed}
      title={`Vídeo do preparo: ${video.title}`}
      allow="encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    /> : <button className="nc-recipe-video-play" type="button" onClick={() => setLoaded(true)}>
      <Play size={20} aria-hidden="true" /> Carregar vídeo aqui
    </button>}
    <a href={urls.watch} target="_blank" rel="noopener" className="nc-recipe-video-link">
      Abrir no YouTube <ExternalLink size={15} aria-hidden="true" />
    </a>
  </section>;
}
