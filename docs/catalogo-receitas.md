# Catálogo de receitas

O app tem 160 receitas locais em português: as 56 anteriores e 104 novas com foco brasileiro, incluindo 26 cafés da manhã, 26 almoços, 26 jantares, 13 lanches e 13 sobremesas. As receitas das cinco categorias aparecem intercaladas na lista inicial. Não há importação em produção nem alterações de dados no Firebase. A lista é combinada em `src/lib/brief-recipes.ts`, usada em Receitas, Favoritos, Planejamento e nas sugestões diárias.

Cada nova receita tem tempo estimado, rendimento-base de duas porções, ingredientes com medidas e instruções completas. Quando usado, um ingrediente já cozido é indicado na lista. As 152 receitas sem foto recebem ilustrações próprias geradas a partir do prato e dos ingredientes, identificadas como ilustração na tela de detalhes; as 8 artes anteriores foram preservadas. Valores de calorias e nutrientes não são estimados. A TACO permanece disponível para consultar alimentos; não é fonte de receitas.

O catálogo local pode ser buscado por nome e ingredientes, por refeição e por até 20 minutos. O TheMealDB é uma busca separada, com autoria e idioma da fonte preservados. A troca de porções recalcula quantidades explícitas dos ingredientes locais. Temperos a gosto, intervalos, instruções e rendimento externo não são inventados.

Valide com `node --test tests/house-recipes.test.mjs tests/recipe-catalog-ui.test.mjs tests/regional-recipes.test.mjs tests/recipe-art.test.mjs`, lint, typecheck e build.

## Fotografias reais

Foram acrescentadas 16 fotografias reais de referência, com aprovação para reutilização indicada na página de cada arquivo do Wikimedia Commons. As fotografias são de versões reais do prato; não pretendem mostrar exatamente o resultado das medidas do aplicativo. No detalhe da receita, são identificadas como foto de referência com obra, fotógrafo, origem, licença e adaptação (compressão para WebP; recorte em um caso).

O primeiro painel sugere três receitas com foto de referência e mantém uma sugestão rotativa de todo o catálogo. Quando não localizamos uma fotografia correspondente e licenciada, permanece a ilustração, sem apresentá-la como foto. Os créditos ficam também em `src/lib/recipe-photos.ts`. As condições de cada fotografia se aplicam separadamente ao arquivo de imagem; outras partes do código e do catálogo não mudam de licença.
