# TACO no Nosso Cantinho

A busca usa primeiro um SQLite versionado e somente leitura com 597 alimentos e 15 categorias. Fonte: **Tabela Brasileira de Composição de Alimentos — NEPA/UNICAMP, 4ª ed. revisada e ampliada (2011)**, com [reprodução autorizada mediante crédito](https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf#page=5). O CSV foi normalizado por Fabio Fogliarini Brolesi, [commit fixo ed37fe8](https://github.com/brolesi/taco/tree/ed37fe8b224be49467f7648c7bc84dca9590685c/data/processed/taco), licença MIT em `data/LICENSE-brolesi`. As imagens das quatro novas receitas são ilustrativas, produzidas separadamente dos dados nutricionais.

## Reproduzir o banco

```sh
python scripts/import-taco.py /caminho/taco_composicao.csv data/taco-v4.sqlite
```

O importador verifica 597 IDs, 15 categorias e integridade SQLite. Campos ausentes, traços e quatro resíduos negativos de carboidratos não são publicados como zero. Valores por 100 g da parte comestível; os resultados de preparações distintas não são mesclados. As rotas são autenticadas, e o arquivo não fica em `public`. A Vercel inclui o SQLite apenas nas funções nutricionais.

## Busca e recursos

1. O SQLite responde primeiro. Havendo resultado, nenhuma credencial externa é usada.
2. Depois de uma busca local sem resultados, a integração existente pode consultar a TacoAPI pela RapidAPI. O adaptador reconhece `description`, conforme SDK oficial (também aceita `name` por compatibilidade).
3. A USDA é a última alternativa em “Todas as fontes”, sem resultados de marca e deduplicada por nome normalizado. O código de barras continua separado.
4. A API autenticada `/api/nutrition/catalog` tem listagem, categoria, detalhe, porção, estatísticas, médias, aleatório, ranking de proteína/fibra/energia, filtros nutricionais e cálculo de refeição. O cálculo marca nutrientes parciais quando há ingredientes sem valor registrado.
5. A UI tem busca, categorias e consulta de composição. O endpoint comercial de IA, e alterações de assinatura/cobrança, não foram ativados.

Os [termos da TacoAPI/CodivaTech](https://taco.codivatech.com/terms) restringem cópia em massa da base pela API. A carga aqui usa a publicação licenciada do NEPA, não a API comercial. Não foram copiados dados de usuários ou resultados de IA. A publicação da base não modifica Firestore.
