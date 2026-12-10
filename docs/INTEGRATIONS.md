# Integrações de alimentos e receitas

## TheMealDB — receitas e fotografias
- Busca por nome: `GET /api/recipes?q=chicken`
- Detalhes por ID: `GET /api/recipes/{id}`
- A API V1 documenta busca, lookup e filtro de receitas. O código usa a chave de teste `1` quando `MEALDB_API_KEY` não está definida.
- A chave de teste é adequada para desenvolvimento/educação; para lançamento público em app store, verificar o plano de apoiador e as condições atuais do provedor.
- Manter atribuição e link da fonte em cada receita.

## Open Food Facts — produtos industrializados
- Consulta por código de barras: `GET /api/products/{barcode}`
- A integração lê a API de produto V3 e solicita somente os campos necessários.
- A documentação atual indica V3 como versão recomendada para novas integrações. A busca V2 estruturada continua disponível, mas V2 é legado; não fazer autocomplete agressivo. Respeitar limites publicados pelo projeto.
- Dados colaborativos podem estar incompletos; exibir a origem e não inferir nutrientes ausentes.

## USDA FoodData Central — referência nutricional complementar
- Busca: `GET /api/nutrition/search?q=banana`
- Requer `USDA_FDC_API_KEY`, mantida apenas no servidor.
- O provedor informa limite padrão de 1.000 requisições por hora por IP e envia cabeçalhos de rate limit. A chave não pode ser exposta no navegador.

## TACO via RapidAPI — fonte brasileira prioritária
- A TACO é a referência que queremos priorizar para alimentos brasileiros.
- O endpoint exato e o host RapidAPI precisam ser copiados do contrato/OpenAPI da assinatura de vocês antes de integrar. Não adivinhar rotas nem nomes de campos.
- Quando disponível, configurar a chave em segredo de servidor (`TACO_RAPIDAPI_KEY`) e normalizar porções e nutrientes para uma unidade interna comum (por 100 g).
- Não usar um modelo generativo como fonte de valores nutricionais.

## Variáveis
```env
MEALDB_API_KEY=1
USDA_FDC_API_KEY=
TACO_RAPIDAPI_KEY=
```

Nenhuma chave privada deve ser versionada. As rotas têm validação de parâmetros, timeout e respostas limitadas.
