# Catálogo de receitas

O app tem 178 receitas locais em português: as 160 anteriores e 18 novas de cozinha do dia a dia. O novo lote usa ingredientes fáceis de achar, como arroz, feijão, ovos, fubá, banana, sardinha e legumes. As receitas têm medidas para duas porções; quando o tempo depende de ingredientes já cozidos, isso aparece na lista e na descrição. As receitas das cinco categorias aparecem intercaladas na lista inicial. Não há importação em produção nem alterações de dados no Firebase. A lista é combinada em `src/lib/brief-recipes.ts`, usada em Receitas, Favoritos, Planejamento e nas sugestões diárias.

Cada nova receita tem tempo estimado, rendimento-base de duas porções, ingredientes com medidas e instruções completas. Quando usado, um ingrediente já cozido é indicado na lista. As receitas sem fotografia de referência recebem ilustrações próprias geradas a partir do prato e dos ingredientes, identificadas como ilustração na tela de detalhes; as 8 artes anteriores foram preservadas. Valores de calorias e nutrientes não são estimados. A TACO permanece disponível para consultar alimentos; não é fonte de receitas.

O catálogo local pode ser buscado por nome e ingredientes, por refeição e por até 20 minutos. O TheMealDB é uma busca separada, com autoria e idioma da fonte preservados. A troca de porções recalcula quantidades explícitas dos ingredientes locais. Temperos a gosto, intervalos, instruções e rendimento externo não são inventados.

Valide com `node --test tests/house-recipes.test.mjs tests/recipe-catalog-ui.test.mjs tests/regional-recipes.test.mjs tests/recipe-art.test.mjs`, lint, typecheck e build.

## Fotografias reais

128 das 178 receitas locais têm fotografias reais de referência, publicadas pelo Wikimedia Commons com créditos e licença individuais. As fotografias de variações do prato são identificadas no detalhe. Os créditos, a licença e as adaptações ficam em `src/lib/recipe-photos.ts`. Nas 50 receitas sem foto compatível e reutilizável confirmada, o app ainda exibe a ilustração identificada, sem apresentar um prato diferente como se fosse o da receita.

## Vídeos de preparo

178 das 178 receitas locais têm um link do YouTube conferido pelo oEmbed oficial. Em **Preparo**, o vídeo é carregado sob demanda num iframe com modo privacidade aprimorada e alternativa de abrir diretamente no YouTube. Um vídeo de referência pode ensinar uma variante ou apenas uma etapa do prato; a diferença é explicitada ao lado do player e o preparo escrito continua sendo a instrução para a receita do app. O mesmo vídeo de doce de caju serve como referência para essa sobremesa e para a geleia do sanduíche. Receitas externas exibem o vídeo fornecido pelo TheMealDB apenas se o endereço for reconhecido como um link válido do YouTube.

### Receitas ainda sem foto licenciada confirmada

- Broinhas de fubá com erva-doce
- Pão de milho caseiro com manteiga de ervas
- Bolo de aipim com coco fresco
- Batata-doce amassada com leite de coco e rapadura
- Sanduíche de queijo coalho com doce de caju
- Queijo minas tostado com compota rápida de jabuticaba
- Pão com carne de sol e cebola roxa
- Pão de batata-baroa assado em porção pequena
- Creme de cupuaçu com crocante de castanha
- Curau salgado no copo com alho-poró
- Ovo cozido com farofinha de biju e acerola ao lado
- Bolo de café com cacau em duas canecas
- Caldo de ovos e pão amanhecido
- Castanhas e frutas sobre creme de leite em pó tostado
- Frango com abóbora e ora-pro-nóbis
- Arroz de jambu com camarão
- Tambaqui assado com crosta de castanha-do-pará
- Pirarucu na frigideira com purê de banana-da-terra
- Camarão de panela com chuchu e coentro
- Bobó rápido de cogumelos e aipim
- Vatapá de legumes com castanha-de-caju
- Farofa úmida de banana-da-terra com feijão-manteiguinha
- Costelinha de porco com canjiquinha e agrião
- Frango ensopado com maxixe e milho
- Cuscuz de milho com carne desfiada e abobrinha
- Salada de palmito, milho e feijão-branco
- Arroz caipira de porco e repolho
- Berinjela de forno com feijão-preto e tomate
- Purê de mandioquinha com iscas de fígado e cebola
- Escondidinho de mandioquinha com alho-poró
- Jiló dourado com frango e requeijão no pão
- Salada de feijão manteiguinha com pepino e castanha
- Batata-doce assada com frango e milho
- Pinhão salteado com frango e repolho-roxo
- Purê de ervilha e hortelã com linguicinha acebolada
- Abóbora com ora-pro-nóbis e ovos mexidos
- Sopa de fubá com couve e ovo
- Macarrão de panela com abóbora e couve
- Cuscuz de milho com camarão e coentro
- Panqueca de massa verde com frango e tomate
- Bolinho de arroz e couve na air fryer
- Escondidinho de banana-da-terra e frango em potinhos
- Tortilha de milho verde com queijo coalho
- Palitos de mandioquinha com páprica e alho
- Cestinhas de pão integral com palmito
- Pasta de feijão-fradinho com pimentão assado
- Milho tostado com amendoim e pimenta-de-cheiro
- Pastel de forno de escarola e ricota
- Bruschetta de maxixe refogado com coalhada
- Tostinhas de abóbora, queijo meia cura e sálvia
