# Celebração em pixel art

A direção dos personagens vem de `public/assets/brief/mini.webp` (a arte em pixel) e das poses de `celebrating.webp` e `couple-water.webp`. As nove poses novas, desenhadas a partir dessas referências, estão no atlas WebP sem fundo `public/assets/sprites/couple-poses.webp`. O atlas é lido da esquerda para a direita, de cima para baixo, em células de 96 × 96 px. Todas têm a mesma escala; os pés ficam na mesma linha salvo no pulo intencional.

`src/lib/couple-sprite-timeline.ts` compõe três sequências: brinde e beijo no registro, brinde/pulo/beijo na meta e beijo/abraço nas demais ações. O anúncio para leitor de tela e os critérios de sucesso permanecem no fluxo de registro. Preferência de movimento reduzido mantém o quadro de abraço, sem partículas. A sobreposição é decorativa, não recebe foco nem captura toques.
