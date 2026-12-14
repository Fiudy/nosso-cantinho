# Catálogo de receitas

O app tem 56 receitas locais: 8 preexistentes e 48 receitas originais em português, com 10 cafés da manhã, 10 almoços, 10 jantares, 10 lanches e 8 sobremesas novas. Não há importação em produção nem alterações de dados no Firebase. A lista é combinada em `src/lib/brief-recipes.ts`, usada em Receitas, Favoritos, Planejamento e nas sugestões diárias.

Cada nova receita tem tempo estimado, rendimento-base de duas porções, ingredientes com medidas e instruções completas. Quando usado, um ingrediente já cozido é indicado na lista. As capas novas ilustram a categoria, não representam uma fotografia do prato. Valores de calorias e nutrientes não são estimados. A TACO permanece disponível para consultar alimentos; não é fonte de receitas.

O catálogo local pode ser buscado por nome e ingredientes, por refeição e por até 20 minutos. O TheMealDB é uma busca separada, com autoria e idioma da fonte preservados. A troca de porções recalcula quantidades explícitas dos ingredientes locais. Temperos a gosto, intervalos, instruções e rendimento externo não são inventados.

Valide com `node --test tests/house-recipes.test.mjs tests/recipe-catalog-ui.test.mjs`, lint, typecheck e build.
