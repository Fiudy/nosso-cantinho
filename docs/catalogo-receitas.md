# Catálogo de receitas

O app tem 178 receitas locais em português: as 160 anteriores e 18 novas de cozinha do dia a dia. O novo lote usa ingredientes fáceis de achar, como arroz, feijão, ovos, fubá, banana, sardinha e legumes. As receitas têm medidas para duas porções; quando o tempo depende de ingredientes já cozidos, isso aparece na lista e na descrição. As receitas das cinco categorias aparecem intercaladas na lista inicial. Não há importação em produção nem alterações de dados no Firebase. A lista é combinada em `src/lib/brief-recipes.ts`, usada em Receitas, Favoritos, Planejamento e nas sugestões diárias.

Cada nova receita tem tempo estimado, rendimento-base de duas porções, ingredientes com medidas e instruções completas. Quando usado, um ingrediente já cozido é indicado na lista. As receitas sem fotografia de referência recebem ilustrações próprias geradas a partir do prato e dos ingredientes, identificadas como ilustração na tela de detalhes; as 8 artes anteriores foram preservadas. Valores de calorias e nutrientes não são estimados. A TACO permanece disponível para consultar alimentos; não é fonte de receitas.

O catálogo local pode ser buscado por nome e ingredientes, por refeição e por até 20 minutos. O TheMealDB é uma busca separada, com autoria e idioma da fonte preservados. A troca de porções recalcula quantidades explícitas dos ingredientes locais. Temperos a gosto, intervalos, instruções e rendimento externo não são inventados.

Valide com `node --test tests/house-recipes.test.mjs tests/recipe-catalog-ui.test.mjs tests/regional-recipes.test.mjs tests/recipe-art.test.mjs`, lint, typecheck e build.

## Fotografias reais

O catálogo tem 25 fotografias reais de referência: 15 anteriores e 10 novas. A imagem genérica de creme de manga foi removida, preservando a ilustração da receita. As fotografias são publicadas, com aprovação para reutilização indicada na página de cada arquivo do Wikimedia Commons. A legenda explicita diferenças relevantes entre a versão fotografada e a do app. As fotografias são de versões reais do prato; não pretendem mostrar exatamente o resultado das medidas do aplicativo. No detalhe da receita, são identificadas como foto de referência com obra, fotógrafo, origem, licença e adaptação (compressão para WebP; recorte quando aplicável).

O primeiro painel sugere três receitas com foto de referência e mantém uma sugestão rotativa de todo o catálogo. Quando não localizamos uma fotografia correspondente e licenciada, permanece a ilustração, sem apresentá-la como foto. Os créditos ficam também em `src/lib/recipe-photos.ts`. As condições de cada fotografia se aplicam separadamente ao arquivo de imagem; outras partes do código e do catálogo não mudam de licença.
