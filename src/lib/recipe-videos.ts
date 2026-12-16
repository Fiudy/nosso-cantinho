import { recipeSlug } from './screens.ts';

export type CuratedRecipeVideo = { id: string; title: string; channel: string; note?: string };
const idPattern = /^[A-Za-z0-9_-]{11}$/;
const youtubeHosts = new Set(['www.youtube.com', 'youtube.com', 'm.youtube.com']);

export function youtubeVideoId(value: unknown): string | undefined {
  if (typeof value !== 'string' || !value || value.length > 2048) return;
  let url: URL;
  try { url = new URL(value); } catch { return; }
  if (url.protocol !== 'https:' || url.port || url.username || url.password) return;
  let candidate: string | null | undefined;
  if (url.hostname === 'youtu.be') candidate = /^\/([^/]+)\/?$/.exec(url.pathname)?.[1];
  else if (youtubeHosts.has(url.hostname)) {
    candidate = url.pathname === '/watch'
      ? url.searchParams.get('v')
      : /^\/(?:embed|shorts)\/([^/]+)\/?$/.exec(url.pathname)?.[1];
  } else if (url.hostname === 'www.youtube-nocookie.com') {
    candidate = /^\/embed\/([^/]+)\/?$/.exec(url.pathname)?.[1];
  }
  return candidate && idPattern.test(candidate) ? candidate : undefined;
}

export function youtubeUrls(id: string) {
  if (!idPattern.test(id)) return;
  return {
    watch: 'https://www.youtube.com/watch?v=' + id,
    embed: 'https://www.youtube-nocookie.com/embed/' + id,
  };
}

export const recipeVideos: Readonly<Record<string, CuratedRecipeVideo>> = {
  "mingau-de-fuba-com-banana": {
    "id": "yfK2B-2uvfc",
    "title": "TEM FUBÁ E BANANA?FAÇA ESSE MINGAU DE BANANA COM FUBÁ PRONTO EM 10 MINUTOS",
    "channel": "Jack Dicas e Receitas",
    "note": "O vídeo usa açúcar; no Nosso Cantinho, a banana madura adoça o mingau e a canela dá sabor."
  },
  "tapioca-com-banana-e-canela": {
    "id": "OZPSjhdIexc",
    "title": "TAPIOCA COM BANANA E CANELA",
    "channel": "EVA PRATES   RECEITAS"
  },
  "inhame-cozido-com-ovo-mexido": {
    "id": "KnkbWfOpmNU",
    "title": "inhame cozido com ovos mexidos e linguiça. Primeiro cozinhamos",
    "channel": "nimay oficial",
    "note": "O vídeo inclui linguiça; a receita do Nosso Cantinho usa só inhame cozido com ovos mexidos."
  },
  "arroz-e-feijao-caseiro": {
    "id": "vI0OpgiSYYI",
    "title": "ARROZ E FEIJÃO CASEIRO!",
    "channel": "Leonardo Abreu",
    "note": "O vídeo ensina a dupla desde o início; no app, o feijão entra já cozido."
  },
  "frango-ensopado-com-batata": {
    "id": "gjMQHT7Gczg",
    "title": "FRANGO COZIDO SIMPLES COM BATATAS | Nandu Andrade",
    "channel": "Nandu Andrade",
    "note": "As medidas e os temperos do vídeo são diferentes; no app, o frango é preparado com tomate e colorau."
  },
  "sardinha-acebolada-com-tomate": {
    "id": "4UMqBvxsA7o",
    "title": "Sardinha ao molho! Muito fácil e saudavel!",
    "channel": "Simples Assim por Patricia Santos",
    "note": "O vídeo prepara sardinha fresca com tomate e cebola; no app, usamos sardinha em lata para agilizar."
  },
  "pure-de-abobora-com-carne-moida": {
    "id": "TbZfVmCFY34",
    "title": "ESSE PURÊ DE ABÓBORA FOI O MELHOR QUE JÁ COMI NA MINHA VIDA | Nandu Andrade",
    "channel": "Nandu Andrade",
    "note": "O vídeo ensina o purê de abóbora. O refogado de carne moída está no passo a passo da receita."
  },
  "couve-com-alho-e-ovo-cozido": {
    "id": "dvEPZWzfEPM",
    "title": "Refogado de couve com ovo",
    "channel": "Antes Que Vire",
    "note": "O vídeo refoga os ovos junto com a couve. Para seguir o app, cozinhe os ovos à parte e sirva sobre a couve."
  },
  "sopa-de-aipim-com-cenoura": {
    "id": "DEPQ7LgzWWI",
    "title": "Caldo Vegano de Mandioca (aipim) – 2 receitas uma com cenoura e outra com couve (caldo verde)",
    "channel": "Bate Papo Veg",
    "note": "Escolha a primeira versão do vídeo, caldo de aipim com cenoura. O mesmo vídeo também ensina caldo verde."
  },
  "arroz-mexido-com-cenoura-e-repolho": {
    "id": "xcjY9mllwCg",
    "title": "Como Fazer Arroz Oriental com Ovos e Legumes (Yakimeshi)",
    "channel": "Ovo de Novo",
    "note": "O vídeo mostra como mexer arroz com ovos, cenoura e vagem. No app, o repolho entra no lugar da vagem."
  },
  "abobrinha-de-panela-com-ovos": {
    "id": "uRhIlFLIBKY",
    "title": "ABOBRINHA E CENOURA REFOGADAS COM OVOS: UM PRATO COMPLETO, NUTRITIVO E COLORIDO! - Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo refoga abobrinha e cenoura com ovos. O app usa abobrinha com tomate, sem cenoura."
  },
  "sopa-de-macarrao-com-batata-e-cenoura": {
    "id": "UTZFVTbATHk",
    "title": "SOPA DE LEGUMES COM MACARRÃO DELICIOSA E ECONÔMICA | Cook'n Enjoy 1201",
    "channel": "Cook'n Enjoy",
    "note": "O vídeo mostra uma sopa de macarrão com legumes. Use a batata, a cenoura e os demais ingredientes da receita do app."
  },
  "batata-rustica-ao-forno": {
    "id": "0Eem9EenicM",
    "title": "NÃO FAÇA BATATA ANTES DE VER ESTA RECEITA FÁCIL DE  BATATA ASSADA CROCANTE",
    "channel": "Nandu Andrade",
    "note": "As batatas são assadas no forno. No app, temperamos com alho e orégano."
  },
  "sanduiche-de-cenoura-com-repolho-crocante": {
    "id": "OPOK1KhYvdY",
    "title": "VEDA # 13 - Sanduiche Super Saúdavel de Repolho e Cenoura!",
    "channel": "Clarice Mertz",
    "note": "Na versão do app, sirva a cenoura e o repolho crocante no pão francês com iogurte e limão."
  },
  "bolinho-de-feijao-na-frigideira": {
    "id": "W_wYtXl3eXk",
    "title": "BOLINHO DE FEIJÃO SEQUINHO E FÁCIL DE FAZER  | Nandu Andrade",
    "channel": "Nandu Andrade",
    "note": "O vídeo mostra uma versão de bolinho de feijão. No app, use aveia e doure na frigideira conforme o preparo escrito."
  },
  "banana-em-calda-de-laranja": {
    "id": "YdXfGXSui18",
    "title": "banana em calda de laranja, uma sobremesa deliciosa que agrada tanto aos adultos como às crianças.",
    "channel": "culinariaterapia. com por Dyne e Zinha",
    "note": "As medidas do vídeo são outras; no app, use só banana, suco de laranja e, se quiser, canela."
  },
  "mamao-com-limao-e-farofinha-de-coco": {
    "id": "EDDFdKZxT20",
    "title": "Farofa de coco com castanha-de-caju e limão | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo ensina uma farofa de coco com limão. No app, a cobertura leva aveia e é servida com mamão fresco."
  },
  "creme-de-banana-com-amendoim-torrado": {
    "id": "59zXJ_9fhJc",
    "title": "Doce de Banana Caseiro Sem Açúcar -  Receita Rápida e Fácil",
    "channel": "Alessandra Xavier",
    "note": "O vídeo mostra como cozinhar banana amassada até engrossar. Na versão do app, use canela e finalize com amendoim torrado."
  },
  "frango-grelhado-com-quinoa-e-legumes": {
    "id": "cqsU0vC6tlI",
    "title": "Frango Grelhado com Legumes ao Vapor e Quinoa – Receita Completa",
    "channel": "Fazer Delícias",
    "note": "O vídeo explica como grelhar o frango, cozinhar a quinoa e preparar o brócolis; no app, o tomate-cereja vai fresco."
  },
  "salmao-grelhado-com-salada-colorida": {
    "id": "8VQNiRoKlGs",
    "title": "Salmão no azeite com salada clássica: receita leve e saborosa | Alex Atala",
    "channel": "Alex Atala",
    "note": "A salada do vídeo tem outra composição. Use as folhas, o tomate e o pepino da lista do app."
  },
  "bowl-de-lentilha-com-arroz-integral": {
    "id": "N2fllQ_Lirs",
    "title": "Arroz integral com lentilha e cenoura 🥕",
    "channel": "Receitas  Práticas  e Saudáveis.",
    "note": "O vídeo ensina a combinação de arroz integral, lentilha e cenoura. No app, monte a tigela com tomate e cheiro-verde."
  },
  "omelete-de-legumes-e-queijo-branco": {
    "id": "OURe3Whl1hk",
    "title": "Receita Fácil e Prática: Omelete de Legumes",
    "channel": "Continente",
    "note": "O vídeo usa ricota e legumes específicos. No app, escolha os legumes que tiver e use queijo branco."
  },
  "iogurte-com-banana-aveia-e-canela": {
    "id": "p6CfQQcMFWE",
    "title": "Receita: Iogurte grego com banana grelhada (06/10/23)",
    "channel": "Vida e Saúde NT",
    "note": "O vídeo grelha a banana e faz iogurte caseiro. No app, sirva banana fresca, aveia e canela com iogurte natural."
  },
  "tapioca-de-queijo-minas-e-tomate": {
    "id": "pgCdC46fWoY",
    "title": "Tapioca com queijo, tomate e orégano @CookFork",
    "channel": "Thiago Sodré",
    "note": "O vídeo prepara a goma em casa. No app, use goma hidratada e recheie com queijo minas e tomate."
  },
  "arroz-integral-feijao-preto-e-couve": {
    "id": "HIzn_uYlqSk",
    "title": "Como fiz meu jantar econômico de hoje: Feijão preto, arroz, calabresa acebolada, couve e farofa",
    "channel": "Look do Fogão",
    "note": "O vídeo mostra feijão preto e couve refogada num prato com outros acompanhamentos. No app, sirva com arroz integral e sem calabresa."
  },
  "tilapia-assada-com-abobora-e-abobrinha": {
    "id": "Lfg2PksDA4U",
    "title": "FILÉ DE TILÁPIA ASSADO / PEIXE AO MEDITERRÂNEO - Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "A tilápia é assada no vídeo com outros legumes; aqui, os acompanhamentos são abóbora e abobrinha."
  },
  "cuscuz-com-ovo-mexido-e-tomate": {
    "id": "8ZikG6X55Uk",
    "title": "Ovos mexidos assim é perfeito - farofa de cuscuz com ovos mexido",
    "channel": "Van Oliveira",
    "note": "No vídeo, o cuscuz é misturado aos ovos. Na receita do app, sirva com ovos mexidos e tomate por cima."
  },
  "crepioca-de-espinafre-e-ricota": {
    "id": "60C54oIx6iM",
    "title": "CREPIOCA COM  RICOTA RECEITA PRATICA E FÁCIL DE FAZER",
    "channel": "Luh Costa",
    "note": "O vídeo mostra a massa de crepioca e o recheio de ricota. No app, acrescente espinafre conforme o preparo escrito."
  },
  "panqueca-de-banana-com-aveia": {
    "id": "LvmAwSYEiTI",
    "title": "PANQUECA DE BANANA COM AVEIA SEM AÇÚCAR SEM FARINHA | Cook'n Enjoy 1112",
    "channel": "Cook'n Enjoy"
  },
  "mingau-de-maca-e-canela": {
    "id": "jXLboXKEiFk",
    "title": "MINGAU DE MAÇÃ COM CANELA - Episódio 142 - Receitas da Mussinha",
    "channel": "Mussinha",
    "note": "Compare as medidas com as do app antes de cozinhar."
  },
  "pao-integral-com-abacate-e-ovo": {
    "id": "I3gGGt3uR7E",
    "title": "Avocado Toast c/ ovo pochê e bacon crocante | Léo Abreu",
    "channel": "Como faz",
    "note": "O vídeo mostra uma torrada com abacate e ovo pochê, com bacon. No app, montamos no pão integral com ovo de frigideira e sem bacon."
  },
  "iogurte-com-mamao-chia-e-castanha": {
    "id": "9O5JkpzHTGo",
    "title": "TROQUE O PÃO POR MAMÃO E VEJA O RESULTADO",
    "channel": "Marco Baggio | Nutricionista",
    "note": "O vídeo mostra a combinação de mamão, iogurte e chia. No app, finalize com castanha-de-caju e raspas de limão."
  },
  "sanduiche-quente-de-banana-e-queijo-minas": {
    "id": "oCI6bdosExE",
    "title": "LANCHE RÁPIDO E DELICIOSO: Receita de sanduíche de banana e queijo",
    "channel": "La Fora Cozinha",
    "note": "O vídeo mostra a montagem na frigideira; no app, usamos pão integral e queijo minas."
  },
  "tigela-de-manga-iogurte-e-coco": {
    "id": "13ncGndVSqU",
    "title": "Taça de Manga e Iogurte com Calda Perfumada",
    "channel": "Gastronomismo",
    "note": "O vídeo usa uma calda; no app, a tigela de manga e iogurte é finalizada com coco."
  },
  "beiju-de-coco-com-frutas-frescas": {
    "id": "cF5NpXpHZow",
    "title": "Beijú  de tapioca  com coco.",
    "channel": "Receitas  Práticas  e Saudáveis.",
    "note": "O vídeo demonstra a base de tapioca com coco. No app, complete com frutas frescas ao servir."
  },
  "ovos-ao-molho-de-tomate-com-torradas": {
    "id": "y2l0tqLuYqQ",
    "title": "OVOS RANCHEIROS (SHAKSHUKA): DELÍCIA NO MOLHO DE TOMATE - Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo ensina os ovos cozidos no molho; no app, o molho é mais simples e o prato vai com torradas."
  },
  "baiao-de-dois-com-abobora-e-coentro": {
    "id": "8WNlDBlXUck",
    "title": "Baião de dois vegetariano com legumes | Rodrigo Hilbert | Tempero de Família",
    "channel": "Receitas",
    "note": "O vídeo é uma versão vegetariana com outros legumes. No app, o baião de dois leva abóbora e coentro."
  },
  "frango-desfiado-com-pure-de-aipim": {
    "id": "X2GuIPYWXHg",
    "title": "Receita de ESCONDIDINHO de FRANGO com MANDIOCA fácil",
    "channel": "Hanamizuki TV",
    "note": "O vídeo ensina a base de mandioca e frango na versão escondidinho. No app, o purê é servido com o frango por cima."
  },
  "macarrao-integral-com-sardinha-e-tomate": {
    "id": "eKDrPWbWMhk",
    "title": "Macarrão com sardinha: receita é simples e fácil de fazer | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo mostra como preparar o molho com sardinha. No app, o macarrão é integral."
  },
  "salada-morna-de-grao-de-bico-e-batata-doce": {
    "id": "ISrz81EjjmU",
    "title": "Roasted Sweet Potato Salad With Arugula",
    "channel": "Framed Recipes",
    "note": "Vídeo em inglês com grão-de-bico, batata-doce assada e rúcula. O app usa um molho mais simples de limão e azeite."
  },
  "peixe-ao-molho-de-coco-e-pimentao": {
    "id": "HhDII2zt19w",
    "title": "PEIXE COM LEITE DE COCO: FÁCIL, LEVE E MUITO SABOROSA - Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo usa filé de merluza; no app, usamos pescada e menos pimentões."
  },
  "arroz-de-panela-com-ervilha-e-cogumelos": {
    "id": "DNSFnOKQBHk",
    "title": "Arroz com cogumelo e tomate feito em uma panela só! 🥘 | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo mostra o arroz com cogumelos em uma panela. Na receita do app, o complemento é ervilha."
  },
  "abobrinha-recheada-com-lentilha-e-mucarela": {
    "id": "sCgq_f4Gv84",
    "title": "These Stuffed Zucchini Boats With Lentils Are Better Than Meat! Healthy and Vegan",
    "channel": "Vegan Recipes",
    "note": "Vídeo em inglês de abobrinha recheada com lentilha no forno. Aqui usamos muçarela e molho de tomate."
  },
  "quibe-de-abobora-e-trigo-com-hortela": {
    "id": "9PtYNo9gtVc",
    "title": "COMO FAZER QUIBE DE ABÓBORA | Receitas Vegetarianas | Rafael Ribas",
    "channel": "Mohamad Hindi",
    "note": "O vídeo mostra o quibe de abóbora com trigo, com outros temperos. Aqui usamos hortelã no preparo."
  },
  "carne-moida-com-quiabo-e-tomate": {
    "id": "7Qbu8m8cXQs",
    "title": "Carne moída com quiabo: aprenda a fazer refeição caseira e saborosa | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo usa extrato de tomate e ensina a selar o quiabo. No app, tomate fresco entra no refogado."
  },
  "feijao-fradinho-com-atum-e-vinagrete": {
    "id": "jeXOP4Wlkqk",
    "title": "Atum com Feijão Frade | Receitas | Pingo Doce",
    "channel": "Pingo Doce",
    "note": "O vídeo usa feijão-frade, o mesmo feijão-fradinho. O vinagrete e os acompanhamentos variam; siga os ingredientes do app."
  },
  "caldo-de-abobora-com-gengibre": {
    "id": "iNhioSGGNGk",
    "title": "SOPA ABÓBORA COM GENGIBRE | LUIZA ZAIDAN",
    "channel": "Luiza Zaidan",
    "note": "O preparo é de abóbora com gengibre; siga as medidas do Nosso Cantinho para render duas porções."
  },
  "sopa-de-feijao-com-couve-e-macarrao": {
    "id": "YY3XjO-xNSw",
    "title": "SOPA DE MACARRÃO COM FEIJÃO, BEM FÁCIL E PRATICA!",
    "channel": "Ana Zambrin",
    "note": "O vídeo ensina a base de feijão com macarrão. Na versão do app, acrescente couve no fim."
  },
  "paes-sirios-com-frango-e-molho-de-iogurte": {
    "id": "tk47h5ZxuNs",
    "title": "KEBAB DE FRANGO com molho de iogurte e pão sírio caseiroI Receitas e Temperos",
    "channel": "Receitas e Temperos",
    "note": "O vídeo também ensina o pão sírio caseiro. Para fazer a versão rápida do app, use pães prontos e o recheio da receita."
  },
  "batata-recheada-com-brocolis-e-cottage": {
    "id": "BU67fLjoROw",
    "title": "Como Fazer Batata Recheada de Brocólis - Batata Recheada vegetariana para vender",
    "channel": "Leonardo Queiroz - Expert em Delivery",
    "note": "O vídeo demonstra como rechear a batata com brócolis. No app, faça em casa com queijo cottage."
  },
  "polenta-mole-com-ragu-de-cogumelos": {
    "id": "4TrfPL5R7yM",
    "title": "Polenta mole com cogumelos à provençal  | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo ensina polenta mole com cogumelos à provençal; no app, os cogumelos ficam em molho de tomate."
  },
  "tofu-dourado-com-legumes-e-gergelim": {
    "id": "bK_LbChPoAE",
    "title": "Receita: Legumes com Tofu (21/03/25)",
    "channel": "Vida e Saúde NT",
    "note": "O vídeo ensina tofu com legumes; para dourar e finalizar com gergelim como no app, siga o preparo escrito."
  },
  "frittata-de-batata-e-alho-poro": {
    "id": "tBK8VrWyNk4",
    "title": "OMELETE (FRITADA) DE BATATA COM ALHO PORÓ",
    "channel": "Dicas e Receitas Oficial"
  },
  "cuscuz-marroquino-com-brocolis-e-grao-de-bico": {
    "id": "NvI6Nl35C2A",
    "title": "Cuscuz marroquino com legumes: aprenda a fazer receita vegetariana | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo usa uma seleção diferente de legumes. No app, adicione brócolis e grão-de-bico à semolina hidratada."
  },
  "pao-com-caponata-de-berinjela-e-ricota": {
    "id": "-90s4XxFOmc",
    "title": "CAPONATA DE BERINJELA SUPER RÁPIDA, FEITA NA PANELA! ANTEPASTO DE BERINGELA",
    "channel": "Ana Zambrin",
    "note": "O vídeo ensina o antepasto de panela. Para montar o pão do app, acrescente a ricota ao servir."
  },
  "arroz-cremoso-de-espinafre-e-feijao-branco": {
    "id": "L3Y37p_ZZbI",
    "title": "Arroz com talos de espinafre - Rita, Help! Me ensina a cozinhar! | Com Rita Lobo",
    "channel": "Panelinha",
    "note": "O vídeo mostra como reaproveitar arroz com espinafre; no app, feijão-branco dá corpo ao arroz cremoso."
  },
  "homus-de-beterraba-com-palitos-crocantes": {
    "id": "tqCKnn6EbO8",
    "title": "HOMUS DE GRÃO-DE-BICO COM BETERRABA",
    "channel": "Cozinha Fritz & Frida",
    "note": "O vídeo assa a beterraba e serve com pão. A versão do app usa beterraba cozida e palitos crocantes."
  },
  "mini-sanduiches-de-pate-de-atum": {
    "id": "3Q8shLs0s_E",
    "title": "LANCHE NATURAL COM PATÊ DE ATUM OU SARDINHA | Sanduíche prático, leve e fácil pra ter na geladeira",
    "channel": "Julia Nakaya",
    "note": "O vídeo oferece atum ou sardinha. No app, usamos atum e iogurte, servidos em minissanduíches."
  },
  "pipoca-com-paprica-defumada": {
    "id": "g_2zaQa8MaY",
    "title": "O Segredo da PIPOCA DELICIOSA da minha amiga italiana",
    "channel": "Nutricionista Patricia Leite",
    "note": "O vídeo usa páprica doce e parmesão. No app, tempere a pipoca com páprica defumada e sal."
  },
  "bolinho-de-cenoura-e-aveia-de-frigideira": {
    "id": "efMXzi76M9k",
    "title": "Bolo de cenoura de frigideira // Receita",
    "channel": "TotalPass Brasil",
    "note": "O vídeo demonstra bolo de cenoura e aveia na frigideira. A massa do app é dividida em bolinhos e não usa suplemento nem cobertura."
  },
  "torradas-com-pasta-de-ervilha-e-hortela": {
    "id": "dcp3KmcHYrE",
    "title": "Homus de ervilha com hortelã | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo mostra a pasta de ervilha e hortelã em versão homus. No app, passe a pasta sobre pão integral tostado."
  },
  "wrap-de-couve-com-queijo-e-cenoura": {
    "id": "pLIxJXBgiak",
    "title": "Viver Bem Receitas | Wrap de couve",
    "channel": "Unimed",
    "note": "O vídeo ensina a enrolar o wrap na folha de couve com cenoura. Use queijo branco e o recheio do app no lugar do peito de peru."
  },
  "batida-de-mamao-com-aveia-e-limao": {
    "id": "N6kAuTR_vbc",
    "title": "PARA QUE SERVE VITAMINA DE BANANA COM MAMÃO E AVEIA?",
    "channel": "Arte 2 Irmãos",
    "note": "O vídeo bate mamão e aveia com banana; o app usa limão."
  },
  "maca-com-pasta-de-amendoim-e-granola": {
    "id": "U0wfFA4Q0j8",
    "title": "Sheet Pan Apple Nachos 3 Ways | Healthy & Fun Snack for Kids",
    "channel": "Create Kids Club",
    "note": "O vídeo em inglês sugere diferentes coberturas para fatias de maçã. Para a nossa, use pasta de amendoim e granola."
  },
  "espetinhos-de-tomate-minas-e-manjericao": {
    "id": "OYNxB96ahnY",
    "title": "Espetinho Caprese - Chef Ana Lemgruber (2024)",
    "channel": "Dicas e Receitas do Ganesha Organico",
    "note": "O vídeo mostra um espetinho caprese. A receita do app usa queijo minas."
  },
  "biscoito-de-banana-e-coco-com-aveia": {
    "id": "4BTPIxyMRTc",
    "title": "O MELHOR BISCOITO DE BANANA COM AVEIA! Sem açúcar, sem leite e sem ovo!",
    "channel": "NA COZINHA COM A GERUZA",
    "note": "O vídeo ensina o biscoito de banana com aveia. Para a versão do app, acrescente coco."
  },
  "banana-quente-com-cacau-e-castanha": {
    "id": "NbUzG3QxoCo",
    "title": "Banana 🍌 frita fica uma delícia 😋",
    "channel": "Canal da Cleo Nunes",
    "note": "O vídeo mostra como dourar a banana na frigideira. Para esta versão, corte as bananas e finalize com cacau, canela e castanha-de-caju como na receita escrita."
  },
  "maca-assada-com-aveia-e-nozes": {
    "id": "tIb1hBSsRxU",
    "title": "Яблоки Запеченные в Духовке с Овсяными Хлопьями и Орехами",
    "channel": "Секреты домоводства",
    "note": "O vídeo em inglês mostra maçã assada com aveia e castanhas; use as nozes da receita do app."
  },
  "creme-gelado-de-manga-com-maracuja": {
    "id": "9RjQXNlRv2A",
    "title": "Misturei Manga, Maracujá e Iogurte e Fiz Essa Delícia",
    "channel": "Receita Perfeita",
    "note": "O vídeo mostra uma mousse com manga, maracujá e iogurte. No app, a polpa de maracujá vai por cima."
  },
  "abacaxi-grelhado-com-iogurte-e-hortela": {
    "id": "LviugTs7xVk",
    "title": "Receita: Abacaxi grelhado com creme",
    "channel": "Vida e Saúde NT",
    "note": "O vídeo ensina a dourar o abacaxi na frigideira. Troque o creme por iogurte natural e hortelã para seguir a versão do app."
  },
  "copinhos-de-morango-com-ricota-e-cacau": {
    "id": "biJO0k1B9t0",
    "title": "Receita Fácil Sobremesa de morango com Creme de Ricota",
    "channel": "Receita Fácil IV7",
    "note": "O vídeo ensina a base de uma sobremesa de morango com creme de ricota. Na versão do app, monte em copinhos e finalize com cacau."
  },
  "peras-cozidas-com-laranja-e-canela": {
    "id": "RUq0dUetRjM",
    "title": "#091 Receita de Pera em Calda - Como Fazer Receita Simples | CozinhandoRapido",
    "channel": "Cozinhando Rapido",
    "note": "O vídeo mostra o ponto da pera em calda. No app, use laranja e canela para aromatizar."
  },
  "creme-de-abacate-com-banana-e-cacau": {
    "id": "wBF4y7xb9Gs",
    "title": "Mousse de abacate com banana",
    "channel": "Receitas da Tereza",
    "note": "O vídeo ensina a base de abacate e banana. Para a versão do app, bata também o cacau."
  },
  "salada-de-frutas-com-calda-de-maracuja": {
    "id": "mip325lQhW8",
    "title": "VOCÊ VAI QUERER COMER TODO ESSE POTE DE CALDA, DE TÃO BOM QUE FICA NA SALADA DE FRUTAS Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo ensina a preparar calda para salada de frutas. O preparo do app usa a calda de maracujá."
  },
  "pao-de-queijo-de-frigideira-com-polvilho-azedo": {
    "id": "9fWHs_IyYW8",
    "title": "Pão de Queijo na Frigideira / Sem Forno, Rápida e Fofinho!",
    "channel": "RECEITAS E DICAS DA CRIS",
    "note": "O vídeo mostra o preparo na frigideira. Use polvilho azedo e as medidas da receita do app."
  },
  "broinhas-de-fuba-com-erva-doce": {
    "id": "7B29EM3dFj0",
    "title": "Broinha de fubá da vovó/ Receita antiga",
    "channel": "Família Oliveira",
    "note": "O vídeo ensina broinhas de fubá. Para a nossa versão, siga as medidas e o uso de erva-doce do app."
  },
  "pao-na-chapa-com-requeijao-de-casquinha": {
    "id": "XaKqT7lr5I4",
    "title": "Pão com requeijão na chapa!",
    "channel": "Monta Encanta"
  },
  "pao-de-milho-caseiro-com-manteiga-de-ervas": {
    "id": "sx-lSHM0fJY",
    "title": "PÃO DE MILHO VERDE: Receita fácil de um pão com miolo macio e adocicado",
    "channel": "Amo Pão Caseiro",
    "note": "O vídeo mostra a massa do pão de milho; acompanhe com a manteiga de ervas do app."
  },
  "milho-verde-cremoso-com-coco": {
    "id": "BBsZ7hLgpTk",
    "title": "Mingau de Milho Verde - Arraiá da Vovó Maria (#15)",
    "channel": "Canal da Vovó Maria",
    "note": "O vídeo mostra o ponto do mingau de milho verde; para a nossa versão, incorpore o coco e a canela."
  },
  "canjica-branca-de-coco-e-amendoim": {
    "id": "SHK-SFkSW8U",
    "title": "CANJICA CREMOSA COM AMENDOIM E COCO | Receita Fácil e Aconchegante . Receitas de Festa Junina",
    "channel": "Kelli Moreira - Receitas Fáceis e Rápidas"
  },
  "pamonha-salgada-de-travessa-com-queijo-coalho": {
    "id": "Hdffyg1uqvQ",
    "title": "PAMONHA DE FORNO/QUEIJO COALHO/LIQUIDIFICADOR-094 #pamonhadeforno# pamonhacomqueijo Em casa #comigo",
    "channel": "Segredos da Mamys"
  },
  "bolo-de-aipim-com-coco-fresco": {
    "id": "duIh-schxOs",
    "title": "Carola Troisgros ensina receita de BOLO DE AIPIM COM COCO da sua mãe | Que Marravilha",
    "channel": "Receitas",
    "note": "O vídeo usa medidas de um bolo grande. A versão do app é para uma forma pequena."
  },
  "cuca-de-goiabada-com-farofa-crocante": {
    "id": "9gvOIanItcs",
    "title": "Cuca de goiabada DELICIOSA! Farofinha crocante, goiabada e massa bem fofinha e fácil!",
    "channel": "Ana Zambrin"
  },
  "bolo-pequeno-de-milho-com-iogurte": {
    "id": "2vxQzl-cJvc",
    "title": "☑️ BOLO DE MILHO COM IOGURTE NATURAL - SUPER GOSTOSO!",
    "channel": "Cozinhando do meu jeito",
    "note": "O vídeo mostra o bolo de milho com iogurte em tamanho maior. Use as medidas da versão pequena do app."
  },
  "macaxeira-dourada-com-queijo-de-coalho": {
    "id": "ZlcfGqSWoHQ",
    "title": "MANDIOCA FRITA | Cozinha Básica | Mohamad Hindi",
    "channel": "Mohamad Hindi",
    "note": "O vídeo ensina a dourar a mandioca depois de cozida, por imersão. Na nossa versão, toste na frigideira com manteiga de garrafa e sirva com queijo coalho."
  },
  "batata-doce-amassada-com-leite-de-coco-e-rapadura": {
    "id": "lIByKZfVRQ8",
    "title": "DOCE DE BATATA DOCE DA ROÇA COM LEITE DE COCO",
    "channel": "IRAMI PEREIRA",
    "note": "O vídeo usa batata-doce amassada e leite de coco com açúcar; o app finaliza com rapadura."
  },
  "tigela-de-acai-com-farinha-d-agua-e-banana-da-terra": {
    "id": "Mf6PSaZzai0",
    "title": "Receita de Açaí com Banana (sem açúcar e sem xarope)",
    "channel": "Shila Minari",
    "note": "O vídeo faz uma base de açaí com banana. No app, a banana-da-terra é dourada à parte e servida com farinha-d’água."
  },
  "sanduiche-de-queijo-coalho-com-doce-de-caju": {
    "id": "1v1wAzbIP58",
    "title": "Doce de Caju em Calda | Receitas de Açúcar e Sal",
    "channel": "Receitas de Açúcar e Sal | Iara Carneiro",
    "note": "O vídeo ensina o doce de caju em calda. Para o sanduíche do app, use uma camada fina de doce com queijo coalho dourado."
  },
  "queijo-minas-tostado-com-compota-rapida-de-jabuticaba": {
    "id": "w_XnfkB9NrU",
    "title": "Geleia caseira de jabuticaba | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo ensina a geleia de jabuticaba. No app, prepare a compota rápida e sirva com queijo minas tostado."
  },
  "pao-com-carne-de-sol-e-cebola-roxa": {
    "id": "IJKbZYzvKQE",
    "title": "Sanduíche de carne de sol na nata",
    "channel": "Betânia",
    "note": "O vídeo mostra sanduíche de carne de sol na nata. Nosso recheio leva cebola roxa e requeijão."
  },
  "pao-de-batata-baroa-assado-em-porcao-pequena": {
    "id": "WV768s1NNSo",
    "title": "PĂO DE MANDIOQUINHA SUPER FOFINHO E MUITO FÁCIL | Cook'n Enjoy 981",
    "channel": "Cook'n Enjoy",
    "note": "O vídeo faz pães de mandioquinha. Para quatro pãezinhos, use as medidas do app."
  },
  "bolinho-de-chuva-assado-com-laranja": {
    "id": "x4_jssPznxM",
    "title": "BOLINHO DE CHUVA: Receita de bolinho de chuva sem fritura! Bolinho de chuva assado para seu lanche.",
    "channel": "Kelli Moreira - Receitas Fáceis e Rápidas",
    "note": "O vídeo ensina a versão assada. O bolinho do app leva laranja."
  },
  "granola-de-castanha-do-para-cacau-e-coco": {
    "id": "OHxOQDGon7Q",
    "title": "Você sabe fazer granola?",
    "channel": "Paola Carosella",
    "note": "O vídeo mostra o preparo da granola caseira. Siga as medidas do app para castanha-do-pará, cacau e coco."
  },
  "creme-de-cupuacu-com-crocante-de-castanha": {
    "id": "C4h0MmYkiOU",
    "title": "COMO FAZER CREME DE CUPUAÇU DELICIOSO",
    "channel": "Marcia Almeida",
    "note": "O vídeo ensina um creme de cupuaçu. A versão do app usa iogurte e castanha torrada na cobertura."
  },
  "curau-salgado-no-copo-com-alho-poro": {
    "id": "J8jeOVG9Uzc",
    "title": "Delicioso e cremoso CURAU SALGADO - Mulheres (04/06/2025)",
    "channel": "Mulheres",
    "note": "O vídeo ensina o curau salgado. Sirva a versão do app com o refogado de alho-poró."
  },
  "ovo-cozido-com-farofinha-de-biju-e-acerola-ao-lado": {
    "id": "AjpWZdnnshw",
    "title": "Aprenda a fazer farofa com ovo",
    "channel": "Zaffari",
    "note": "O vídeo mostra uma farofa de ovos. No app, os ovos são cozidos e servidos com a farofinha de biju e acerolas."
  },
  "bolo-de-cafe-com-cacau-em-duas-canecas": {
    "id": "QWGLZ_Q9AWI",
    "title": "BOLO DE CANECA NO MICRO-ONDAS (receita)",
    "channel": "Manual do Mundo",
    "note": "O vídeo mostra a técnica do bolo de caneca no micro-ondas. Use as medidas do app para o café coado e o cacau."
  },
  "biscoito-de-polvilho-e-queijo-de-forno": {
    "id": "3V53bZj6K2o",
    "title": "O SEGREDO DO MARAVILHOSO BISCOITO DE POLVILHO ASSADO COM QUEIJO 🧀",
    "channel": "Receitas da Vivi - Viviane Fiuza"
  },
  "caldo-de-ovos-e-pao-amanhecido": {
    "id": "pYfv7Wd9G_I",
    "title": "Sopa de pão com ovos à moda portuguesa",
    "channel": "Letícia Massula - Cozinha da Matilde",
    "note": "O vídeo mostra a sopa portuguesa de pão e ovos. A versão do app tem caldo leve e leva o pão amanhecido."
  },
  "castanhas-e-frutas-sobre-creme-de-leite-em-po-tostado": {
    "id": "-8Akrnr0FCE",
    "title": "RECHEIO DE LEITE EM PÓ TOSTADO | RECHEIO PARA BOLOS, TORTAS, OVOS, BOMBONS",
    "channel": "Jana Cabral",
    "note": "O vídeo demonstra um recheio de leite em pó tostado. O app usa leite em pó tostado num creme frio com goiaba e castanhas."
  },
  "arroz-carreteiro-de-carne-de-panela": {
    "id": "mf5MGIvUwnQ",
    "title": "ARROZ CARRETEIRO Mineiro ECONÔMICO: Com sobras de carne em Uma Panela só",
    "channel": "Cozinha Cheia de Graça",
    "note": "O vídeo usa sobras de carne no arroz carreteiro. Para a versão do app, use carne de panela desfiada."
  },
  "moqueca-capixaba-de-pescada-com-urucum": {
    "id": "Y1cd4Nr_Aak",
    "title": "Como fazer Moqueca Capixaba com LeoFragaCosta",
    "channel": "Leo Fraga Costa",
    "note": "O vídeo ensina a técnica da moqueca capixaba. Use a pescada e o urucum indicados no app."
  },
  "feijao-tropeiro-de-couve-e-ovo": {
    "id": "JvNKN-BLdj8",
    "title": "Feijão Tropeiro Tradicional: Receita Completa e Muito Saborosa | Sabor de Vida",
    "channel": "TV Aparecida",
    "note": "O vídeo ensina o tropeiro tradicional. A opção do app não leva bacon."
  },
  "galinhada-com-milho-fresco-e-acafrao-da-terra": {
    "id": "kfcVVvErjEc",
    "title": "Receita de Galinhada Fácil e Rápida | Receita Caseira",
    "channel": "Coralinda Receitas com Amor",
    "note": "O vídeo ensina a galinhada de uma panela. A receita do app leva milho fresco e cúrcuma."
  },
  "frango-com-abobora-e-ora-pro-nobis": {
    "id": "kLC-37ul7no",
    "title": "Do Campo para a mesa: Frango com Ora-Pro-Nobis - Você Bonita (30/03/2022)",
    "channel": "Gazeta Lab",
    "note": "O vídeo ensina frango com ora-pro-nóbis. O app acrescenta abóbora para encorpar o caldo."
  },
  "arroz-de-jambu-com-camarao": {
    "id": "7mvAoiT0dIE",
    "title": "Arroz paraense - Videorreceitas Urbano 2025",
    "channel": "Urbano Alimentos",
    "note": "O vídeo mostra uma versão do arroz paraense. Use as medidas de camarão e jambu indicadas no app."
  },
  "tambaqui-assado-com-crosta-de-castanha-do-para": {
    "id": "1utHsi-nVvk",
    "title": "Tambaqui assado no forno: veja receita de Rodrigo Oliveira | Band Receitas",
    "channel": "Band Receitas",
    "note": "O vídeo ensina a assar tambaqui no forno. Na versão do app, o peixe leva crosta de castanha-do-pará."
  },
  "pirarucu-na-frigideira-com-pure-de-banana-da-terra": {
    "id": "hemGTxWAQWU",
    "title": "Filé de Pirarucu com Farofa e Vinagrete- Você Bonita (07/07/2023)",
    "channel": "Gazeta Lab",
    "note": "O vídeo ensina o filé de pirarucu com farofa e vinagrete. No app, sirva com o purê de banana-da-terra."
  },
  "cuxa-de-vinagreira-com-arroz-e-gergelim": {
    "id": "Zv0rT3B1F7Q",
    "title": "Arroz de Cuxá (Vinagreira)",
    "channel": "Escola de Gastronomia Social Ivens Dias Branco",
    "note": "O vídeo mostra arroz de cuxá com vinagreira. A versão do app usa gergelim e não leva camarão seco."
  },
  "macarrao-com-frango-ao-molho-de-pequi-e-tomate": {
    "id": "emeWCyLuAEE",
    "title": "MACARRÃO TALHARIM AO MOLHO DE PEQUI COM FRANGO / DEDICO ESTA RECEITA AOS APAIXONADOS POR PEQUI",
    "channel": "- Iara - Receitas da mamãe",
    "note": "O vídeo usa talharim ao molho de pequi com frango. No app, use penne e polpa de pequi sem caroço."
  },
  "camarao-de-panela-com-chuchu-e-coentro": {
    "id": "ORfdTAf2jt4",
    "title": "CAMARÃO COM CHUCHU | Silvana Oliveira",
    "channel": "Silvana Oliveira",
    "note": "O vídeo mostra camarão com chuchu. Para o preparo do app, siga as medidas e finalize com coentro."
  },
  "bobo-rapido-de-cogumelos-e-aipim": {
    "id": "fVnM-e0UPnY",
    "title": "Bobó de mix de cogumelos com farofa de maracujá | Rodrigo Hilbert | Tempero de Família",
    "channel": "Receitas",
    "note": "O vídeo mostra um bobó de cogumelos com farofa de maracujá. Nosso preparo é mais simples e dispensa a farofa."
  },
  "vatapa-de-legumes-com-castanha-de-caju": {
    "id": "-nbDrfie_3o",
    "title": "Vatapá Vegetariano por Alex Atala",
    "channel": "Alex Atala",
    "note": "O vídeo mostra um vatapá vegetariano. No app, use cenoura, vagem e castanha-de-caju."
  },
  "escondidinho-de-abobora-com-carne-seca": {
    "id": "PQEUSUei8L0",
    "title": "ESCONDIDINHO DE ABÓBORA COM CARNE SECA - SUPER FÁCIL E RÁPIDO | Cook'n Enjoy 820",
    "channel": "Cook'n Enjoy"
  },
  "farofa-umida-de-banana-da-terra-com-feijao-manteiguinha": {
    "id": "JGJizY9_2GE",
    "title": "Essa Farofa de Banana da Terra Vai Te Surpreender (só 3 ingredientes e Qualidade de Restaurante )",
    "channel": "Sertão Cultura e Culinária",
    "note": "O vídeo mostra a farofa de banana-da-terra. O preparo do app combina a banana dourada com feijão-manteiguinha."
  },
  "costelinha-de-porco-com-canjiquinha-e-agriao": {
    "id": "wC2lE8m0KDs",
    "title": "CANJIQUINHA COM COSTELINHA é o sabor Junino Raiz! 🔥🥣 | Ana Maria Braga | Receitas",
    "channel": "Receitas",
    "note": "O vídeo ensina canjiquinha com costelinha; a receita do app acrescenta agrião no final."
  },
  "carne-de-sol-com-nata-e-pure-de-jerimum": {
    "id": "LolPYeTOiVU",
    "title": "CARNE DE SOL NA NATA DO NORDESTE | FAMOSA em GRANDES RESTAURANTES DO BRASIL",
    "channel": "Chef Janaína Barrêto",
    "note": "O vídeo mostra a carne de sol na nata. Sirva com o purê de jerimum do app."
  },
  "frango-ensopado-com-maxixe-e-milho": {
    "id": "3KkFLUS3z_M",
    "title": "PREPARANDO FRANGO COM MAXIXE",
    "channel": "Lúcia Ferreira",
    "note": "O vídeo ensina frango com maxixe. A receita do app também leva milho."
  },
  "ovos-no-molho-de-abobora-e-couve": {
    "id": "JzVK2sxSIAc",
    "title": "Shakshuka simplificada | Viver Bem Receitas",
    "channel": "Unimed",
    "note": "O vídeo mostra ovos cozidos no molho de tomate. No app, essa técnica é feita com molho espesso de abóbora e couve."
  },
  "cuscuz-de-milho-com-carne-desfiada-e-abobrinha": {
    "id": "P2SAoa9M-Zg",
    "title": "Cuscuz NORDESTINO com CARNE SECA e QUEIJO - Você Bonita (07/06/2024)",
    "channel": "Gazeta Lab",
    "note": "O vídeo ensina cuscuz nordestino com carne-seca e queijo. No app, use carne de panela desfiada e abobrinha."
  },
  "salada-de-palmito-milho-e-feijao-branco": {
    "id": "xbYmD8676yE",
    "title": "Salada de feijão| salada de feijão fradinho| salada saudável #60",
    "channel": "Cozinha é Cultura",
    "note": "A salada do vídeo também leva milho e palmito, mas usa feijão-fradinho em vez de feijão-branco."
  },
  "arroz-caipira-de-porco-e-repolho": {
    "id": "uVmSqH_okgc",
    "title": "O que é suã? Descubra e aprenda a fazer o arroz com carne de porco | Edu Guedes | The Chef",
    "channel": "Band Receitas",
    "note": "O vídeo mostra o arroz com carne de porco feito com suã. A receita do app usa outro corte e acrescenta repolho."
  },
  "bife-acebolado-com-pure-de-batata-doce-e-rucula": {
    "id": "WUSqAIoja0U",
    "title": "O MELHOR BIFE ACEBOLADO | Receitas | Mohamad Hindi",
    "channel": "Mohamad Hindi",
    "note": "O vídeo ensina o bife acebolado. Para o purê de batata-doce e a rúcula, siga a receita do app."
  },
  "berinjela-de-forno-com-feijao-preto-e-tomate": {
    "id": "wSAB85YiXkk",
    "title": "BERINJELA NO FORNO: UMA EXPLOSÃO DE SABORES QUE FALTAVA NA SUA COZINHA.",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo ensina a assar a berinjela; para juntar feijão-preto e tomate, siga a receita do app."
  },
  "pure-de-mandioquinha-com-iscas-de-figado-e-cebola": {
    "id": "kKcKhpKNxPo",
    "title": "Iscas de fígado acebolado — Receitas TudoGostoso",
    "channel": "TudoGostoso",
    "note": "O vídeo ensina as iscas aceboladas. O purê de mandioquinha fica no preparo escrito."
  },
  "lentilha-de-panela-com-cenoura-inhame-e-louro": {
    "id": "kH6104_b6Jc",
    "title": "Como fazer LENTILHA COM LEGUMES 💚",
    "channel": "Sabores do Éden - Culinária Vegetariana",
    "note": "O vídeo mostra lentilha refogada com cenoura e legumes. O preparo do app leva inhame e louro."
  },
  "escondidinho-de-mandioquinha-com-alho-poro": {
    "id": "RYhBJ7JE6w8",
    "title": "ESCONDIDINHO DE MANDIOQUINHA: receita fácil para o jantar",
    "channel": "TV Aparecida",
    "note": "O vídeo mostra a montagem do escondidinho de mandioquinha com outro recheio. Use o alho-poró da receita do app."
  },
  "omelete-aberta-de-palmito-e-pimenta-de-cheiro": {
    "id": "ymVT_4juaCk",
    "title": "OMELETE RECHEADA: Dicas para um Café da Manhã Saudável 💚",
    "channel": "Alessandra Xavier",
    "note": "O vídeo ensina omelete recheada e sugere palmito. No app, ela fica aberta e leva pimenta-de-cheiro."
  },
  "pao-frances-com-pernil-acebolado-e-agriao": {
    "id": "TljsXDXnpv4",
    "title": "Receita deliciosa de Sanduíche de Pernil com Léo Roncon",
    "channel": "TV Aparecida",
    "note": "O vídeo mostra a montagem de um sanduíche de pernil; a versão do app tem cebola dourada e agrião."
  },
  "tapioca-de-carne-de-sol-com-coalho": {
    "id": "iHcWHirw-hk",
    "title": "TAPIOCA INVERTIDA (OU RENDADA) COM CARNE SECA E QUEIJO | Receitas | Mohamad Hindi",
    "channel": "Mohamad Hindi",
    "note": "O vídeo mostra uma tapioca rendada com carne seca e queijo. O recheio do app usa carne de sol e queijo coalho."
  },
  "chuchu-gratinado-com-queijo-minas": {
    "id": "ppmfuK2wcHI",
    "title": "Chuchu gratinado com queijo gruyère - Você Bonita (26/05/2022)",
    "channel": "Gazeta Lab",
    "note": "O vídeo usa gruyère para gratinar o chuchu; a receita do app usa queijo minas."
  },
  "cuscuz-paulista-de-sardinha-na-travessa": {
    "id": "MfZ5lglTKEU",
    "title": "CUSCUZ PAULISTA: A Melhor Receita que Você vai Comer. ⏰ Simples e Rápido!",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo ensina cuscuz paulista com sardinha; o app monta numa travessa."
  },
  "tutu-rapido-de-feijao-carioca-com-couve": {
    "id": "qsugkkVFfNg",
    "title": "TUTU DE FEIJÃO COM COUVE. COMIDA MINEIRA SIMPLES E GOSTOSA",
    "channel": "Divinas Receitas",
    "note": "Veja o ponto do tutu no vídeo. Para a versão rápida com feijão-carioca, use as medidas do app."
  },
  "mandioca-dourada-com-picadinho-de-linguica-e-vinagrete": {
    "id": "1N-_xAGfp7A",
    "title": "Mandioca Com Linguiça | Delícias da Eleni",
    "channel": "Delícias da Eleni",
    "note": "O vídeo mostra a combinação de mandioca e linguiça. O vinagrete está na receita do app."
  },
  "jilo-dourado-com-frango-e-requeijao-no-pao": {
    "id": "eLilv19_WNI",
    "title": "JILÓ REFOGADO: SIMPLES, RÁPIDO E MUITO SABOROSO  - Wilza Leonel",
    "channel": "Cozinha da Wilza",
    "note": "O vídeo ensina a dourar o jiló. Para montar o sanduíche com frango e requeijão, siga o preparo escrito."
  },
  "salada-de-feijao-manteiguinha-com-pepino-e-castanha": {
    "id": "zpk3jz1jXWs",
    "title": "Pirarucu com Salada de Feijão Manteiguinha e Caldo de Couve: Passo a Passo | TÁ PAGO TNT",
    "channel": "TNT Brasil",
    "note": "O vídeo mostra o preparo do feijão manteiguinha para a salada, servido com peixe. No app, a salada leva pepino e castanha."
  },
  "moqueca-de-banana-da-terra-com-dende": {
    "id": "phQvpY0yi8s",
    "title": "Moqueca de banana da terra | RECEITA VEGANA FÁCIL",
    "channel": "TV Aparecida",
    "note": "A moqueca do vídeo também usa dendê e leite de coco e inclui chuchu."
  },
  "batata-doce-assada-com-frango-e-milho": {
    "id": "td8-RoWrSzg",
    "title": "Batata Recheada de Forno - Receita simples e Deliciosa com Frango!",
    "channel": "Nossa Panela",
    "note": "O vídeo usa batata inglesa recheada com frango. A receita do app usa batata-doce e milho."
  },
  "peixe-em-crosta-de-farinha-de-mandioca": {
    "id": "n5Z9mwcqs78",
    "title": "PEIXE EMPANADO COM FARINHA DE MANDIOCA SEM GLUTEN - COM CALDÃO ALIMENTOS",
    "channel": "Caldão Alimentos",
    "note": "O vídeo mostra a cobertura de farinha de mandioca; ajuste temperos e cocção conforme a receita escrita."
  },
  "travessa-de-berinjela-tomate-e-queijo-coalho": {
    "id": "abRiIA4GmYI",
    "title": "Berinjela Assada com Tomate e Queijo  - Receita simples, fácil, prática",
    "channel": "Leonay Luz Emagrecimento",
    "note": "O vídeo mostra como montar e assar a berinjela com tomate e queijo. No app, use queijo coalho."
  },
  "pinhao-salteado-com-frango-e-repolho-roxo": {
    "id": "7U-ydm23Q-M",
    "title": "Entrevero de pinhão",
    "channel": "TudoGostoso",
    "note": "O vídeo mostra o ponto do pinhão salteado com frango, mas inclui outras carnes. A versão do app leva repolho-roxo."
  },
  "pure-de-ervilha-e-hortela-com-linguicinha-acebolada": {
    "id": "hslqa4rxcDY",
    "title": "Purê de ervilha | Receita Panelinha | Com Rita Lobo",
    "channel": "Panelinha",
    "note": "O vídeo ensina o purê. A hortelã e a linguicinha acebolada estão no preparo escrito."
  },
  "abobora-com-ora-pro-nobis-e-ovos-mexidos": {
    "id": "iUS2G20W9WY",
    "title": "Omelete de Ora Pro Nóbis | Receita Low Carb e Nutritiva",
    "channel": "Jardineiro Amador",
    "note": "O vídeo mostra ovos com ora-pro-nóbis em forma de omelete. A receita do app usa ovos mexidos e abóbora."
  },
  "pao-integral-com-hamburguer-de-feijao-preto-e-repolho": {
    "id": "aJ_uv01ifT4",
    "title": "HAMBÚRGUER DE FEIJÃO | VEGAN",
    "channel": "Marina Araujo",
    "note": "O vídeo ensina o hambúrguer de feijão-preto. A receita do app serve com pão integral e repolho."
  },
  "sopa-de-fuba-com-couve-e-ovo": {
    "id": "1BoE8TqjWDg",
    "title": "MINGAU DE FUBÁ COM COUVE E OVO",
    "channel": "Cozinhando com a Lê",
    "note": "O vídeo mostra a versão mais espessa da sopa de fubá, também feita com couve e ovo."
  },
  "salada-de-beterraba-laranja-e-queijo-coalho": {
    "id": "exDjDNs8bfQ",
    "title": "SALADA DE BETERRABA COM LARANJA",
    "channel": "As três panelas",
    "note": "O vídeo ensina a salada de beterraba com laranja. O queijo coalho dourado é um complemento da versão do app."
  },
  "macarrao-de-panela-com-abobora-e-couve": {
    "id": "ITN2cXtQGZw",
    "title": "Receita de Macarronada ao Molho de Abóbora",
    "channel": "Marca Renata",
    "note": "O vídeo ensina o macarrão com molho de abóbora. Na versão do app, o molho leva couve refogada."
  },
  "cuscuz-de-milho-com-camarao-e-coentro": {
    "id": "B7UFFO1H1Us",
    "title": "Como FAZER CUSCUZ NORDESTINO na Cuscuzeira e Com FLOCÃO",
    "channel": "Receitas do Kiu",
    "note": "O vídeo demonstra o cuscuz de flocão na cuscuzeira. Siga a receita escrita para o refogado de camarão."
  },
  "omelete-de-forno-com-repolho-e-alho-poro": {
    "id": "TRa7dik-VBY",
    "title": "OMELETE DE REPOLHO DE FORNO receita RÁPIDA!!!",
    "channel": "Terapeuta Ana",
    "note": "O vídeo mostra a omelete de repolho assada; o app também usa alho-poró."
  },
  "carne-de-panela-desfiada-com-vagem-e-tomate": {
    "id": "XgsDd7FvviQ",
    "title": "Carne de panela desfiada: aprenda a fazer receita versátil e DELICIOSA | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo ensina a carne de panela desfiada. Siga a receita escrita para completar o preparo com vagem e tomate."
  },
  "tomates-recheados-com-arroz-milho-e-requeijao": {
    "id": "_Vq53abkgr4",
    "title": "POMODORI RIPIENI DI RISO AL FORNO con Patate - La Vera Ricetta Romana di Chef Max Mariola",
    "channel": "Chef Max Mariola",
    "note": "Vídeo em italiano: mostra tomates assados recheados com arroz. No app, o recheio também leva milho e requeijão."
  },
  "panqueca-de-massa-verde-com-frango-e-tomate": {
    "id": "NG1P0lUl-Pc",
    "title": "PANQUECA DE ESPINAFRE COM FRANGO {Deliciooooosa!!!!} | Mamãe Vida Saudável #201",
    "channel": "Mamãe Vida Saudável",
    "note": "O vídeo prepara uma panqueca de espinafre recheada com frango; as medidas e temperos podem diferir."
  },
  "bolinho-de-arroz-e-couve-na-air-fryer": {
    "id": "VAL3ZlpnjBA",
    "title": "NÃO SABE O QUE FAZER COM A SOBRA DE ARROZ? | RECEITA SIMPLES SEM FRITURA | Gabriel Freitas",
    "channel": "Gabriel Freitas",
    "note": "O vídeo mostra como moldar e assar o bolinho de arroz na air fryer. A receita do app leva couve."
  },
  "escondidinho-de-banana-da-terra-e-frango-em-potinhos": {
    "id": "1bmBenpVgWE",
    "title": "Escondidinho de CARNE SECA com BANANA DA TERRA - Mulheres (29/01/2024)",
    "channel": "Mulheres",
    "note": "O vídeo demonstra a montagem com purê de banana-da-terra, mas usa carne-seca. No app, o recheio é de frango."
  },
  "tortilha-de-milho-verde-com-queijo-coalho": {
    "id": "xZMKeYUfW1I",
    "title": "PANQUECA DE MILHO VERDE COM QUEIJO! 😍 FÁCIL, DELICIOSA E PERFEITA PARA O CAFÉ DA MANHÃ!",
    "channel": "Cozinhando com Leandro",
    "note": "O vídeo ensina discos de milho verde e queijo na frigideira. A versão do app usa fubá e queijo coalho."
  },
  "palitos-de-mandioquinha-com-paprica-e-alho": {
    "id": "iCZw5z7Qap4",
    "title": "😋MANDIOQUINHA ASSADA CROCANTE E DOURADA - ACOMPANHAMENTO FÁCIL, SAUDÁVEL E SURPREENDENTE!",
    "channel": "Não custa tentar!",
    "note": "O vídeo ensina a dourar a mandioquinha no forno. A versão do app utiliza palitos temperados com páprica, alho e orégano."
  },
  "chips-de-batata-doce-com-limao-e-alecrim": {
    "id": "7RdRlpcZAa8",
    "title": "Tabuleiro de Chips de Batata Doce Crocante com Alecrim e Limão - As Minhas Receitas",
    "channel": "Joana Roque"
  },
  "cestinhas-de-pao-integral-com-palmito": {
    "id": "wOtQk5PGoyc",
    "title": "Cestinha Recheada No Air Fryer",
    "channel": "Super Receitas",
    "note": "O vídeo mostra outro preparo de cestinhas. Siga a receita escrita para o pão integral e o recheio de palmito."
  },
  "pasta-de-feijao-fradinho-com-pimentao-assado": {
    "id": "AlYENpHM4J0",
    "title": "Homus de feijão-fradinho | Rita Lobo | Cozinha Prática",
    "channel": "Receitas",
    "note": "O vídeo ensina uma pasta de feijão-fradinho. No app, use pimentão dourado e finalize com coentro."
  },
  "milho-tostado-com-amendoim-e-pimenta-de-cheiro": {
    "id": "knL2MlJtntM",
    "title": "Milho Salteado com Queijo Parmesão - Na Cozinha com Carolina",
    "channel": "Carolina Ferraz",
    "note": "O vídeo demonstra o milho salteado na frigideira, com parmesão. No app, a finalização leva amendoim, limão e pimenta-de-cheiro."
  },
  "pastel-de-forno-de-escarola-e-ricota": {
    "id": "oPxEHwEQTXg",
    "title": "Pastel de forno com ricota e espinafre - Vida Melhor - 22/01/2018",
    "channel": "REDEVIDA",
    "note": "O vídeo usa ricota e espinafre no pastel assado. Na versão do app, o espinafre dá lugar à escarola."
  },
  "tapioca-rendada-de-banana-amendoim-e-cacau": {
    "id": "HfpRumvkLJE",
    "title": "Tapioca de Manteiga de Amendoim e Banana: Fácil e Saboroso",
    "channel": "Continente",
    "note": "O vídeo ensina o recheio de banana e pasta de amendoim. No app, a massa leva gergelim e a finalização, cacau."
  },
  "bruschetta-de-maxixe-refogado-com-coalhada": {
    "id": "aDvk9VzclME",
    "title": "COMO  FAZER MAXIXE  REFOGADO",
    "channel": "Receitas Faceis da Lia",
    "note": "O vídeo ensina o refogado de maxixe. Para montar as torradas com coalhada, siga a receita escrita."
  },
  "sanduiche-de-ovo-e-vinagrete-de-pimentao": {
    "id": "tca-jVCTBvs",
    "title": "Egg Salad Sandwich - Que chique!",
    "channel": "Paola Carosella",
    "note": "O vídeo ensina uma versão do sanduíche de ovo cozido. No app, o tempero é um vinagrete de pimentão."
  },
  "tostinhas-de-abobora-queijo-meia-cura-e-salvia": {
    "id": "5yv7tEQLumc",
    "title": "Easy Autumn Appetizer: Pumpkin and Goat Cheese Garlic Crostini Recipe from @c.health.and.wellness",
    "channel": "Spice World",
    "note": "Vídeo em inglês: prepara crostini de abóbora com queijo de cabra. Na versão do app, use queijo meia cura e sálvia."
  },
  "curau-de-milho-fresco-com-canela": {
    "id": "6owhmIKhIvg",
    "title": "Aprenda a receita de curau de milho, uma iguaria típica da culinária brasileira",
    "channel": "TV Aparecida",
    "note": "O vídeo ensina o curau de milho; o rendimento e o ponto de servir podem variar."
  },
  "pacoca-de-colher-com-aveia-e-iogurte": {
    "id": "ar7VXUPmLNQ",
    "title": "PAÇOCA DE COLHER  PARA COMER DE COLHERADA!",
    "channel": "Monta Encanta",
    "note": "O vídeo apresenta outra versão de paçoca de colher. No app, use a farofa de amendoim e aveia para cobrir o iogurte."
  },
  "arroz-doce-de-coco-limao-e-cravo": {
    "id": "smELtY_Y7NQ",
    "title": "Arroz-doce cremoso com coco: o clássico mais especial",
    "channel": "Zaffari",
    "note": "O vídeo ensina arroz-doce com coco. A versão do app também leva cravo e termina com raspas de limão."
  },
  "cartola-de-banana-com-queijo-coalho": {
    "id": "Rzp49E5mfXo",
    "title": "Cartola - doce de banana com queijo",
    "channel": "Zaffari",
    "note": "O vídeo mostra a cartola tradicional. Na versão do app, use queijo coalho."
  },
  "romeu-e-julieta-de-goiabada-e-ricota-em-tacas": {
    "id": "5FQFiu_xZGI",
    "title": "Taça de Romeu e Julieta por Chef Edil Costa | Clube dos Chefs",
    "channel": "Betânia",
    "note": "O vídeo ensina uma taça de Romeu e Julieta. No app, as camadas são feitas com ricota, iogurte e goiabada."
  },
  "tapioca-granulada-cremosa-com-manga": {
    "id": "pj9F46ljWlw",
    "title": "CUSCUZ DE TAPIOCA COM COCO | HAVAN",
    "channel": "Havan Oficial",
    "note": "O vídeo ensina a hidratar a tapioca granulada com coco. O app serve o creme em taças e finaliza com manga."
  },
  "bolo-de-fuba-em-canecas-com-erva-doce": {
    "id": "lSN9ukNoRMg",
    "title": "COMO FAZER BOLO DE FUBÁ DE CANECA Bolo de caneca de fubá",
    "channel": "Maria Mafalda",
    "note": "O vídeo ensina bolo de fubá na caneca. A massa do app também leva erva-doce."
  },
  "cocadinha-de-forno-com-limao": {
    "id": "5BEA8S4RhUg",
    "title": "A melhor COCADA DE FORNO que você já viu | Passo a passo completo",
    "channel": "TV Aparecida",
    "note": "O vídeo ensina uma cocada de forno em outro formato. No app, as porções individuais levam raspas de limão."
  },
  "sagu-de-uva-com-laranja-e-canela": {
    "id": "3NWYZnpSWtw",
    "title": "SUPER FÁCIL! NÃO ERRE MAIS! O MELHOR SAGU SEM VINHO DO MUNDO!! DELICIOSO! INCRÍVEL! Isamara Amancio",
    "channel": "Isamara Amâncio",
    "note": "O vídeo ensina sagu com suco integral de uva e canela. Na versão do app, use casca de laranja no lugar do cravo."
  },
  "abobora-cozida-com-coco-e-especiarias": {
    "id": "6almPpjcXWA",
    "title": "Aprenda o Verdadeiro Doce de Abóbora com Coco | Sabor de Vida",
    "channel": "TV Aparecida",
    "note": "O vídeo mostra o preparo do doce de abóbora com coco e outra combinação de especiarias."
  },
  "caju-em-calda-curta-com-laranja": {
    "id": "1v1wAzbIP58",
    "title": "Doce de Caju em Calda | Receitas de Açúcar e Sal",
    "channel": "Receitas de Açúcar e Sal | Iara Carneiro",
    "note": "O vídeo ensina doce de caju em calda. O app usa suco de laranja e cravo na calda."
  },
  "mousse-rapida-de-maracuja-com-banana-congelada": {
    "id": "OzSSd0qM6E4",
    "title": "Receitas: Bebida de banana e Mousse de maracujá (08/04/24)",
    "channel": "Vida e Saúde NT",
    "note": "O vídeo também ensina uma bebida; procure o preparo da mousse de banana congelada com maracujá."
  },
  "pera-na-chapa-com-queijo-e-mel-de-engenho": {
    "id": "ri4wFOouHQQ",
    "title": "Poires poêlées au miel | Lidl Cuisine part à la rencontre des producteurs français !",
    "channel": "Lidl Cuisine",
    "note": "Vídeo em francês: mostra como dourar as peras. Na versão do app, finalize com ricota, canela e melado de cana."
  }
};

export function recipeVideo(title: string): CuratedRecipeVideo | undefined {
  const key = recipeSlug(title);
  return Object.hasOwn(recipeVideos, key) ? recipeVideos[key] : undefined;
}
