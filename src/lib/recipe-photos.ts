import { recipeSlug } from './screens.ts';

export type RecipePhoto = { image:string; work:string; author:string; source:string; license:string; licenseUrl:string; cropped?:boolean; referenceNote?:string };

// Framing and the WebP conversion do not imply that the original photographer endorses our app.
export const recipePhotos: Readonly<Record<string,RecipePhoto>> = {
  "bolinho-de-arroz-e-couve-na-air-fryer": {
    "image": "/assets/recipes/photos/bolinho-de-arroz-e-couve-na-air-fryer.webp",
    "work": "Bolinho de arroz 01.jpg",
    "author": "Sintegrity",
    "source": "https://commons.wikimedia.org/wiki/File:Bolinho_de_arroz_01.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "A foto mostra bolinhos de arroz tradicionais. A receita do app leva couve e usa a air fryer."
  },
  "pao-de-milho-caseiro-com-manteiga-de-ervas": {
    "image": "/assets/recipes/photos/pao-de-milho-caseiro-com-manteiga-de-ervas.webp",
    "work": "Broa portuguesa.jpg",
    "author": "EcoTrilhaPortugalTours",
    "source": "https://commons.wikimedia.org/wiki/File:Broa_portuguesa.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "A foto mostra uma broa de milho portuguesa inteira. A receita do app rende pãezinhos e é servida com manteiga de ervas."
  },
  "caldo-de-ovos-e-pao-amanhecido": {
    "image": "/assets/recipes/photos/caldo-de-ovos-e-pao-amanhecido.webp",
    "work": "Sopa de Ajo.jpg",
    "author": "Coralma*",
    "source": "https://commons.wikimedia.org/wiki/File:Sopa_de_Ajo.jpg",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "referenceNote": "A foto mostra a sopa de alho espanhola com ovo. Para o nosso caldo leve com pão tostado, siga os ingredientes do app."
  },
  "bolo-de-cafe-com-cacau-em-duas-canecas": {
    "image": "/assets/recipes/photos/bolo-de-cafe-com-cacau-em-duas-canecas.webp",
    "work": "Tassenkuchen .jpg",
    "author": "Mimschka",
    "source": "https://commons.wikimedia.org/wiki/File:Tassenkuchen_.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "A foto mostra um bolo de chocolate na caneca. A receita do app leva café coado e rende duas porções."
  },
  "costelinha-de-porco-com-canjiquinha-e-agriao": {
    "image": "/assets/recipes/photos/costelinha-de-porco-com-canjiquinha-e-agriao.webp",
    "work": "Canjiquinha em Coronel Fabriciano MG.JPG",
    "author": "HVL",
    "source": "https://commons.wikimedia.org/wiki/File:Canjiquinha_em_Coronel_Fabriciano_MG.JPG",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "referenceNote": "A foto mostra a canjiquinha servida em Coronel Fabriciano (MG), sem identificação da carne ou do acompanhamento. Para a versão com costelinha e agrião, siga a receita do app."
  },
  "pure-de-mandioquinha-com-iscas-de-figado-e-cebola": {
    "image": "/assets/recipes/photos/pure-de-mandioquinha-com-iscas-de-figado-e-cebola.webp",
    "work": "Liver and Onions at the Rathauskeller.jpg",
    "author": "Much Ramblings",
    "source": "https://commons.wikimedia.org/wiki/File:Liver_and_Onions_at_the_Rathauskeller.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "referenceNote": "A foto mostra fígado acebolado com bacon e purê de batata. A versão do app não leva bacon e usa mandioquinha no purê.",
    "cropped": true
  },
  "broinhas-de-fuba-com-erva-doce": {
    "image": "/assets/recipes/photos/broinhas-de-fuba-com-erva-doce.webp",
    "work": "Broa de Fubá @ SL Café (6879095574).jpg",
    "author": "Wagner Tamanaha",
    "source": "https://commons.wikimedia.org/wiki/File:Broa_de_Fub%C3%A1_%40_SL_Caf%C3%A9_%286879095574%29.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "cropped": true,
    "referenceNote": "A foto mostra uma broa de fubá de café. A receita do app rende broinhas com erva-doce."
  },
  "bolo-de-aipim-com-coco-fresco": {
    "image": "/assets/recipes/photos/bolo-de-aipim-com-coco-fresco.webp",
    "work": "Bolo de mandioca e nego bom, Mercado de Jacobina.jpg",
    "author": "Pé de Licuri",
    "source": "https://commons.wikimedia.org/wiki/File:Bolo_de_mandioca_e_nego_bom%2C_Mercado_de_Jacobina.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "cropped": true,
    "referenceNote": "A foto mostra bolo de mandioca vendido na feira de Jacobina (BA). A receita do app leva coco fresco."
  },
  "mini-sanduiches-de-pate-de-atum": {
    "image": "/assets/recipes/photos/mini-sanduiches-de-pate-de-atum.webp",
    "work": "Tuna sandwich.jpg",
    "author": "Le living and co",
    "source": "https://commons.wikimedia.org/wiki/File:Tuna_sandwich.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "mandioca-dourada-com-picadinho-de-linguica-e-vinagrete": {
    "image": "/assets/recipes/photos/mandioca-dourada-com-picadinho-de-linguica-e-vinagrete.webp",
    "work": "Flávio André Linguiça Pantaneira com Mandioca Campo Grande MS (40071719975).jpg",
    "author": "Flávio André / MTur Destinos",
    "source": "https://commons.wikimedia.org/wiki/File:Fl%C3%A1vio_Andr%C3%A9_Lingui%C3%A7a_Pantaneira_com_Mandioca_Campo_Grande_MS_(40071719975).jpg",
    "license": "Domínio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/File:Fl%C3%A1vio_Andr%C3%A9_Lingui%C3%A7a_Pantaneira_com_Mandioca_Campo_Grande_MS_(40071719975).jpg",
    "cropped": true
  },
  "cuscuz-paulista-de-sardinha-na-travessa": {
    "image": "/assets/recipes/photos/cuscuz-paulista-de-sardinha-na-travessa.webp",
    "work": "Cuscuz paulista.jpg",
    "author": "Everton137",
    "source": "https://commons.wikimedia.org/wiki/File:Cuscuz_paulista.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0"
  },
  "cartola-de-banana-com-queijo-coalho": {
    "image": "/assets/recipes/photos/cartola-de-banana-com-queijo-coalho.webp",
    "work": "10-2025 Cartola.jpg",
    "author": "1996rojas",
    "source": "https://commons.wikimedia.org/wiki/File:10-2025_Cartola.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "galinhada-com-milho-fresco-e-acafrao-da-terra": {
    "image": "/assets/recipes/photos/galinhada-com-milho-fresco-e-acafrao-da-terra.webp",
    "work": "Galinhada com ovos.jpg",
    "author": "Márcia Cristina Machado",
    "source": "https://commons.wikimedia.org/wiki/File:Galinhada_com_ovos.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "moqueca-capixaba-de-pescada-com-urucum": {
    "image": "/assets/recipes/photos/moqueca-capixaba-de-pescada-com-urucum.webp",
    "work": "Moqueca capixaba, pirão e arroz.jpg",
    "author": "Noemia Carvalho",
    "source": "https://commons.wikimedia.org/wiki/File:Moqueca_capixaba,_pir%C3%A3o_e_arroz.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "arroz-carreteiro-de-carne-de-panela": {
    "image": "/assets/recipes/photos/arroz-carreteiro-de-carne-de-panela.webp",
    "work": "Arroz Carreteiro 1.jpg",
    "author": "Marcuskuhl",
    "source": "https://commons.wikimedia.org/wiki/File:Arroz_Carreteiro_1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "feijao-tropeiro-de-couve-e-ovo": {
    "image": "/assets/recipes/photos/feijao-tropeiro-de-couve-e-ovo.webp",
    "work": "Feijão tropeiro.jpg",
    "author": "Moe Alves",
    "source": "https://commons.wikimedia.org/wiki/File:Feij%C3%A3o_tropeiro.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "canjica-branca-de-coco-e-amendoim": {
    "image": "/assets/recipes/photos/canjica-branca-de-coco-e-amendoim.webp",
    "work": "Canjica com amendoim.jpg",
    "author": "Melsj",
    "source": "https://commons.wikimedia.org/wiki/File:Canjica_com_amendoim.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "tigela-de-acai-com-farinha-d-agua-e-banana-da-terra": {
    "image": "/assets/recipes/photos/tigela-de-acai-com-farinha-d-agua-e-banana-da-terra.webp",
    "work": "Açaí.jpg",
    "author": "Gervásio Baptista/ABr",
    "source": "https://commons.wikimedia.org/wiki/File:A%C3%A7a%C3%AD.jpg",
    "license": "CC BY 3.0 br",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/br/deed.en"
  },
  "baiao-de-dois-com-abobora-e-coentro": {
    "image": "/assets/recipes/photos/baiao-de-dois-com-abobora-e-coentro.webp",
    "work": "Baião de dois.jpg",
    "author": "Zé Carlos Barretta",
    "source": "https://commons.wikimedia.org/wiki/File:Bai%C3%A3o_de_dois.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "abobora-cozida-com-coco-e-especiarias": {
    "image": "/assets/recipes/photos/abobora-cozida-com-coco-e-especiarias.webp",
    "work": "Colherada de Doce de Abóbora.jpg",
    "author": "ViajantenoPlanetaTerra",
    "source": "https://commons.wikimedia.org/wiki/File:Colherada_de_Doce_de_Ab%C3%B3bora.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "mousse-rapida-de-maracuja-com-banana-congelada": {
    "image": "/assets/recipes/photos/mousse-rapida-de-maracuja-com-banana-congelada.webp",
    "work": "Mousse de maracujá.jpg",
    "author": "Melsj",
    "source": "https://commons.wikimedia.org/wiki/File:Mousse_de_maracuj%C3%A1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "homus-de-beterraba-com-palitos-crocantes": {
    "image": "/assets/recipes/photos/homus-de-beterraba-com-palitos-crocantes.webp",
    "work": "Homemade Beetroot Hummus.jpg",
    "author": "Wikiuni123",
    "source": "https://commons.wikimedia.org/wiki/File:Homemade_Beetroot_Hummus.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "macarrao-integral-com-sardinha-e-tomate": {
    "image": "/assets/recipes/photos/macarrao-integral-com-sardinha-e-tomate.webp",
    "work": "Pasta with sardines.jpg",
    "author": "Toni fattore",
    "source": "https://commons.wikimedia.org/wiki/File:Pasta_with_sardines.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "arroz-e-feijao-caseiro": {
    "work": "Arroz e feijão.jpg",
    "author": "ViajantenoPlanetaTerra",
    "source": "https://commons.wikimedia.org/wiki/File:Arroz_e_feij%C3%A3o.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/arroz-e-feijao-caseiro.webp",
    "referenceNote": "Foto de referência da dupla arroz e feijão; a receita usa feijão-carioca."
  },
  "sopa-de-aipim-com-cenoura": {
    "work": "Sopa mandioca.jpg",
    "author": "Sônia Vill",
    "source": "https://commons.wikimedia.org/wiki/File:Sopa_mandioca.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "image": "/assets/recipes/photos/sopa-de-aipim-com-cenoura.webp",
    "referenceNote": "Foto de referência de sopa de aipim. Na receita do app, vai cenoura."
  },
  "arroz-doce-de-coco-limao-e-cravo": {
    "work": "Arroz Doce.jpg",
    "author": "Luís Tinoco Azevedo",
    "source": "https://commons.wikimedia.org/wiki/File:Arroz_Doce.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "image": "/assets/recipes/photos/arroz-doce-de-coco-limao-e-cravo.webp",
    "referenceNote": "Foto de um arroz-doce tradicional com canela. A receita do app leva coco, limão e cravo."
  },
  "cocadinha-de-forno-com-limao": {
    "work": "Cocada branca - iguaria brasileira (1).jpg",
    "author": "Sintegrity",
    "source": "https://commons.wikimedia.org/wiki/File:Cocada_branca_-_iguaria_brasileira_(1).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/cocadinha-de-forno-com-limao.webp",
    "referenceNote": "Foto de referência de cocada branca. A versão do app é assada e leva limão."
  },
  "mingau-de-maca-e-canela": {
    "work": "Apple cinnamon oatmeal.jpg",
    "author": "Shisma",
    "source": "https://commons.wikimedia.org/wiki/File:Apple_cinnamon_oatmeal.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "image": "/assets/recipes/photos/mingau-de-maca-e-canela.webp",
    "referenceNote": "Foto de referência do mingau com maçã e canela, com cobertura diferente da receita."
  },
  "cuscuz-com-ovo-mexido-e-tomate": {
    "work": "Cuscuz nordestino.jpg",
    "author": "André Koehne",
    "source": "https://commons.wikimedia.org/wiki/File:Cuscuz_nordestino.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/cuscuz-com-ovo-mexido-e-tomate.webp",
    "referenceNote": "Foto de referência do cuscuz de milho. Na receita, sirva com ovo mexido e tomate."
  },
  "cuxa-de-vinagreira-com-arroz-e-gergelim": {
    "work": "Arroz de cuxá.jpg",
    "author": "Ciriice",
    "source": "https://commons.wikimedia.org/wiki/File:Arroz_de_cux%C3%A1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/cuxa-de-vinagreira-com-arroz-e-gergelim.webp",
    "referenceNote": "Foto de referência do arroz de cuxá tradicional. A versão do app não leva camarão seco."
  },
  "frango-ensopado-com-batata": {
    "work": "Chicken stew with mixed vegetables.jpg",
    "author": "FBenjr123",
    "source": "https://commons.wikimedia.org/wiki/File:Chicken_stew_with_mixed_vegetables.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/frango-ensopado-com-batata.webp",
    "referenceNote": "Foto de referência de frango ensopado com legumes. No app, a receita leva batata e tomate."
  },
  "bolinho-de-chuva-assado-com-laranja": {
    "work": "Bolinhos de chuva.jpg",
    "author": "Avelludo",
    "source": "https://commons.wikimedia.org/wiki/File:Bolinhos_de_chuva.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/bolinho-de-chuva-assado-com-laranja.webp",
    "referenceNote": "Foto dos bolinhos de chuva tradicionais. A versão do app é assada e leva laranja."
  },
  "pao-de-queijo-de-frigideira-com-polvilho-azedo": {
    "work": "Pão de queijo.jpg",
    "author": "Samory Santos (Sitenl on en.wikipedia).",
    "source": "https://commons.wikimedia.org/wiki/File:P%C3%A3o_de_queijo.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "image": "/assets/recipes/photos/pao-de-queijo-de-frigideira-com-polvilho-azedo.webp",
    "referenceNote": "Foto de pão de queijo tradicional. O preparo de frigideira do app fica mais achatado."
  },
  "pao-na-chapa-com-requeijao-de-casquinha": {
    "image": "/assets/recipes/photos/pao-na-chapa-com-requeijao-de-casquinha.webp",
    "work": "Pão na chapa 1.jpg",
    "author": "Melsj",
    "source": "https://commons.wikimedia.org/wiki/File:P%C3%A3o_na_chapa_1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "Na foto, pão na chapa tradicional; nesta versão, a cobertura de requeijão fica crocante."
  },
  "milho-verde-cremoso-com-coco": {
    "image": "/assets/recipes/photos/milho-verde-cremoso-com-coco.webp",
    "work": "Canjica1.jpg",
    "author": "Giselli Carvalho",
    "source": "https://commons.wikimedia.org/wiki/File:Canjica1.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "referenceNote": "A foto mostra o creme doce de milho conhecido como curau ou canjica nordestina; esta versão também leva coco."
  },
  "pamonha-salgada-de-travessa-com-queijo-coalho": {
    "image": "/assets/recipes/photos/pamonha-salgada-de-travessa-com-queijo-coalho.webp",
    "work": "Pamonha (unwrapped).jpg",
    "author": "Jorge Peixoto",
    "source": "https://commons.wikimedia.org/wiki/File:Pamonha_%28unwrapped%29.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "referenceNote": "Na foto, pamonha tradicional preparada na palha; a versão do app é salgada, com queijo coalho, e vai à travessa."
  },
  "cuca-de-goiabada-com-farofa-crocante": {
    "image": "/assets/recipes/photos/cuca-de-goiabada-com-farofa-crocante.webp",
    "work": "Cuca de banana.jpg",
    "author": "Ricardo Yasuda",
    "source": "https://commons.wikimedia.org/wiki/File:Cuca_de_banana.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "referenceNote": "Na foto, cuca com farofa e banana; o recheio desta versão é goiabada."
  },
  "bolo-pequeno-de-milho-com-iogurte": {
    "image": "/assets/recipes/photos/bolo-pequeno-de-milho-com-iogurte.webp",
    "work": "Bolo de milho caseiro.jpg",
    "author": "Alebasi24",
    "source": "https://commons.wikimedia.org/wiki/File:Bolo_de_milho_caseiro.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "Na foto, bolo de milho caseiro; a receita do app usa iogurte e forma pequena."
  },
  "pao-frances-com-pernil-acebolado-e-agriao": {
    "work": "Sanduiche de pernil e suco de laranja (5892293245).jpg",
    "author": "Monica Kaneko",
    "source": "https://commons.wikimedia.org/wiki/File:Sanduiche_de_pernil_e_suco_de_laranja_%285892293245%29.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "image": "/assets/recipes/photos/pao-frances-com-pernil-acebolado-e-agriao.webp",
    "referenceNote": "Foto de referência de um pão com pernil; a versão do app também leva cebola dourada e agrião."
  },
  "chuchu-gratinado-com-queijo-minas": {
    "work": "Gratin chouchou.JPG",
    "author": "Cirage",
    "source": "https://commons.wikimedia.org/wiki/File:Gratin_chouchou.JPG",
    "license": "Domínio público",
    "licenseUrl": "https://commons.wikimedia.org/wiki/File:Gratin_chouchou.JPG",
    "image": "/assets/recipes/photos/chuchu-gratinado-com-queijo-minas.webp",
    "referenceNote": "Foto de referência de chuchu gratinado; o app usa queijo minas e farinha de rosca."
  },
  "tutu-rapido-de-feijao-carioca-com-couve": {
    "work": "Tutu à Mineira (7080706387).jpg",
    "author": "Emerson Pardo",
    "source": "https://commons.wikimedia.org/wiki/File:Tutu_%C3%A0_Mineira_%287080706387%29.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "image": "/assets/recipes/photos/tutu-rapido-de-feijao-carioca-com-couve.webp",
    "referenceNote": "Foto de referência de tutu à mineira; no app, o acompanhamento é couve refogada."
  },
  "moqueca-de-banana-da-terra-com-dende": {
    "work": "Moqueca de Banana de Vitória 5.jpg",
    "author": "Sintegrity",
    "source": "https://commons.wikimedia.org/wiki/File:Moqueca_de_Banana_de_Vit%C3%B3ria_5.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/moqueca-de-banana-da-terra-com-dende.webp",
    "referenceNote": "Foto de referência de uma moqueca de banana capixaba; o app usa dendê e leite de coco."
  },
  "travessa-de-berinjela-tomate-e-queijo-coalho": {
    "work": "Melanzane alla Parmigiana.jpg",
    "author": "Blue Lotus",
    "source": "https://commons.wikimedia.org/wiki/File:Melanzane_alla_Parmigiana.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "image": "/assets/recipes/photos/travessa-de-berinjela-tomate-e-queijo-coalho.webp",
    "referenceNote": "Foto de referência de berinjela à parmegiana; o app usa queijo coalho em vez de parmesão."
  },
  "pao-integral-com-hamburguer-de-feijao-preto-e-repolho": {
    "work": "Black Bean Burger with the Works (4733182546).jpg",
    "author": "Vegan Feast Catering",
    "source": "https://commons.wikimedia.org/wiki/File:Black_Bean_Burger_with_the_Works_%284733182546%29.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "image": "/assets/recipes/photos/pao-integral-com-hamburguer-de-feijao-preto-e-repolho.webp",
    "referenceNote": "Foto de referência de hambúrguer de feijão-preto com outros acompanhamentos; no app, é servido com repolho e pão integral."
  },
  "tomates-recheados-com-arroz-milho-e-requeijao": {
    "work": "Tomates farcies végétariennes.jpg",
    "author": "DocteurCosmos",
    "source": "https://commons.wikimedia.org/wiki/File:Tomates_farcies_v%C3%A9g%C3%A9tariennes.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "image": "/assets/recipes/photos/tomates-recheados-com-arroz-milho-e-requeijao.webp",
    "referenceNote": "Foto de referência de tomates assados recheados; no app, o recheio leva arroz, milho e requeijão."
  },
  "tapioca-de-carne-de-sol-com-coalho": {
    "work": "Tapioca de carne seca com brócolis 02.jpg",
    "author": "Mesthic22",
    "source": "https://commons.wikimedia.org/wiki/File:Tapioca_de_carne_seca_com_br%C3%B3colis_02.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/tapioca-de-carne-de-sol-com-coalho.webp",
    "referenceNote": "Foto de referência de tapioca recheada com carne seca e brócolis; o app usa carne de sol e queijo coalho."
  },
  "carne-de-panela-desfiada-com-vagem-e-tomate": {
    "work": "Etli taze fasulye.jpg",
    "author": "E4024",
    "source": "https://commons.wikimedia.org/wiki/File:Etli_taze_fasulye.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/carne-de-panela-desfiada-com-vagem-e-tomate.webp",
    "referenceNote": "Foto de referência de um ensopado de carne com vagem; a versão do app usa carne de panela desfiada e tomate."
  },
  "pao-integral-com-abacate-e-ovo": {
    "image": "/assets/recipes/photos/pao-integral-com-abacate-e-ovo.webp",
    "work": "Fresh Avocado Toast with Egg.jpg",
    "author": "Asramsey",
    "source": "https://commons.wikimedia.org/wiki/File:Fresh_Avocado_Toast_with_Egg.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "Foto de torrada com abacate e ovo; no app, use pão integral."
  },
  "beiju-de-coco-com-frutas-frescas": {
    "image": "/assets/recipes/photos/beiju-de-coco-com-frutas-frescas.webp",
    "work": "Beiju.jpg",
    "author": "Pensar Filmes Território Bacia do Jacuípe",
    "source": "https://commons.wikimedia.org/wiki/File:Beiju.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "referenceNote": "Foto de beiju; no app é servido com coco e frutas."
  },
  "inhame-cozido-com-ovo-mexido": {
    "image": "/assets/recipes/photos/inhame-cozido-com-ovo-mexido.webp",
    "work": "Boiled Yam with Vegetable Scrambled Egg.jpg",
    "author": "Johnnybam",
    "source": "https://commons.wikimedia.org/wiki/File:Boiled_Yam_with_Vegetable_Scrambled_Egg.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de inhame cozido com ovos mexidos e legumes. Os temperos podem variar."
  },
  "frango-grelhado-com-quinoa-e-legumes": {
    "image": "/assets/recipes/photos/frango-grelhado-com-quinoa-e-legumes.webp",
    "work": "\"Pilaf\" of brown rice, quinoa, and vegetables, grilled chicken thigh meat, and sautéed broccoli sprouts 長粒玄米とキヌアのピラフもどき、鶏モモのグリル、芽キャベツのソテー.jpg",
    "author": "naotakem",
    "source": "https://commons.wikimedia.org/wiki/File:%22Pilaf%22_of_brown_rice%2C_quinoa%2C_and_vegetables%2C_grilled_chicken_thigh_meat%2C_and_saut%C3%A9ed_broccoli_sprouts_%E9%95%B7%E7%B2%92%E7%8E%84%E7%B1%B3%E3%81%A8%E3%82%AD%E3%83%8C%E3%82%A2%E3%81%AE%E3%83%94%E3%83%A9%E3%83%95%E3%82%82%E3%81%A9%E3%81%8D%E3%80%81%E9%B6%8F%E3%83%A2%E3%83%A2%E3%81%AE%E3%82%B0%E3%83%AA%E3%83%AB%E3%80%81%E8%8A%BD%E3%82%AD%E3%83%A3%E3%83%99%E3%83%84%E3%81%AE%E3%82%BD%E3%83%86%E3%83%BC.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de frango grelhado com quinoa e legumes. A versão do app usa filé e é servida com brócolis e tomatinhos."
  },
  "panqueca-de-banana-com-aveia": {
    "image": "/assets/recipes/photos/panqueca-de-banana-com-aveia.webp",
    "work": "Banana Pancakes Pk021.jpg",
    "author": "PallaviKhale",
    "source": "https://commons.wikimedia.org/wiki/File:Banana_Pancakes_Pk021.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de panquecas de banana. No app, a massa leva aveia."
  },
  "curau-de-milho-fresco-com-canela": {
    "work": "Canjica1.jpg",
    "author": "Giselli Carvalho",
    "source": "https://commons.wikimedia.org/wiki/File:Canjica1.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "image": "/assets/recipes/photos/curau-de-milho-fresco-com-canela.webp",
    "referenceNote": "Foto de curau tradicional, chamado de canjica em algumas regiões do Brasil."
  },
  "pacoca-de-colher-com-aveia-e-iogurte": {
    "work": "Doce Paçoca.jpg",
    "author": "Márcia Cristina Machado",
    "source": "https://commons.wikimedia.org/wiki/File:Doce_Pa%C3%A7oca.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/pacoca-de-colher-com-aveia-e-iogurte.webp",
    "referenceNote": "Foto de paçoca de amendoim em formato de rolha. No app, a paçoca fica soltinha e é servida sobre iogurte."
  },
  "romeu-e-julieta-de-goiabada-e-ricota-em-tacas": {
    "work": "Queijo minas e goiabada.jpg",
    "author": "Cataleirxs",
    "source": "https://commons.wikimedia.org/wiki/File:Queijo_minas_e_goiabada.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/romeu-e-julieta-de-goiabada-e-ricota-em-tacas.webp",
    "referenceNote": "Foto do Romeu e Julieta tradicional com queijo minas. No app, o doce é servido em taças com creme de ricota."
  },
  "sagu-de-uva-com-laranja-e-canela": {
    "work": "SaguDeVinho.jpg",
    "author": "Scheridon",
    "source": "https://commons.wikimedia.org/wiki/File:SaguDeVinho.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "image": "/assets/recipes/photos/sagu-de-uva-com-laranja-e-canela.webp",
    "referenceNote": "Foto de referência do sagu tradicional de vinho. A receita do app não leva álcool: usa suco de uva integral, laranja e canela."
  },
  "tapioca-granulada-cremosa-com-manga": {
    "work": "Pudim de tapioca.jpg",
    "author": "Melsj",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "Foto de referência de pudim brasileiro de tapioca. A versão do app é servida de colher com manga em cubos.",
    "image": "/assets/recipes/photos/tapioca-granulada-cremosa-com-manga.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Pudim_de_tapioca.jpg"
  },
  "bolo-de-fuba-em-canecas-com-erva-doce": {
    "work": "Bolo de Fubá.jpg",
    "author": "Wilfredo Rodríguez (Wilfredor)",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "referenceNote": "Foto de bolo de fubá tradicional. A versão do app é feita em porções individuais no micro-ondas e leva erva-doce.",
    "image": "/assets/recipes/photos/bolo-de-fuba-em-canecas-com-erva-doce.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Bolo_de_Fub%C3%A1.jpg"
  },
  "pera-na-chapa-com-queijo-e-mel-de-engenho": {
    "work": "Poached pears (6276216866).jpg",
    "author": "Rexness",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "referenceNote": "Foto de referência de pera cozida inteira. No app, a pera é dourada em metades na chapa e finalizada com ricota e melado.",
    "image": "/assets/recipes/photos/pera-na-chapa-com-queijo-e-mel-de-engenho.webp",
    "source": "https://commons.wikimedia.org/wiki/File:Poached_pears_%286276216866%29.jpg"
  },
  "escondidinho-de-abobora-com-carne-seca": {
    "image": "/assets/recipes/photos/escondidinho-de-abobora-com-carne-seca.webp",
    "work": "Escondidinho de carne seca.jpg",
    "author": "mpellegr",
    "source": "https://commons.wikimedia.org/wiki/File:Escondidinho_de_carne_seca.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de escondidinho de carne-seca tradicional; a cobertura da receita do app leva abóbora."
  },
  "macarrao-com-frango-ao-molho-de-pequi-e-tomate": {
    "image": "/assets/recipes/photos/macarrao-com-frango-ao-molho-de-pequi-e-tomate.webp",
    "work": "Fresh Chicken in Tomato Sauce Pasta.jpg",
    "author": "Ralff Nestor Nacor",
    "source": "https://commons.wikimedia.org/wiki/File:Fresh_Chicken_in_Tomato_Sauce_Pasta.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de massa com frango e molho de tomate; o preparo do app leva também polpa de pequi."
  },
  "carne-de-sol-com-nata-e-pure-de-jerimum": {
    "image": "/assets/recipes/photos/carne-de-sol-com-nata-e-pure-de-jerimum.webp",
    "work": "Carne de sol com pirão de leite (6167278187).jpg",
    "author": "Marcelo Träsel from Porto Alegre, Brasil",
    "source": "https://commons.wikimedia.org/wiki/File:Carne_de_sol_com_pir%C3%A3o_de_leite_%286167278187%29.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de carne de sol com pirão de leite. No app, os acompanhamentos são nata e purê de jerimum."
  },
  "ovos-no-molho-de-abobora-e-couve": {
    "image": "/assets/recipes/photos/ovos-no-molho-de-abobora-e-couve.webp",
    "work": "Liat Portal for Foodie Disorder - Pumpkin Shakshuka with Blue Cheese and Pumpkin Seeds.jpg",
    "author": "HaJunkiyada",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Pumpkin_Shakshuka_with_Blue_Cheese_and_Pumpkin_Seeds.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de referência de ovos cozidos em abóbora, na versão com queijo azul e sementes. A nossa leva couve."
  },
  "bife-acebolado-com-pure-de-batata-doce-e-rucula": {
    "image": "/assets/recipes/photos/bife-acebolado-com-pure-de-batata-doce-e-rucula.webp",
    "work": "Bife acebolado ❤️ na casa da Vi (31297898435).jpg",
    "author": "Fernando Cesar Nox from Jundiaí, Brasil",
    "source": "https://commons.wikimedia.org/wiki/File:Bife_acebolado_%E2%9D%A4%EF%B8%8F_na_casa_da_Vi_%2831297898435%29.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto do bife acebolado. No app, acompanhe com purê de batata-doce e rúcula."
  },
  "lentilha-de-panela-com-cenoura-inhame-e-louro": {
    "image": "/assets/recipes/photos/lentilha-de-panela-com-cenoura-inhame-e-louro.webp",
    "work": "Ragoût aux lentilles.jpg",
    "author": "Zantastik",
    "source": "https://commons.wikimedia.org/wiki/File:Rago%C3%BBt_aux_lentilles.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "referenceNote": "Foto de lentilhas cozidas com cenoura e louro. A receita do app acrescenta inhame, em vez de alho-poró."
  },
  "salada-de-beterraba-laranja-e-queijo-coalho": {
    "work": "Roasted beetroot and orange salad at dinner of WCI 2023 Day-1.jpg",
    "author": "Wasiul Bahar",
    "source": "https://commons.wikimedia.org/wiki/File:Roasted_beetroot_and_orange_salad_at_dinner_of_WCI_2023_Day-1.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/salada-de-beterraba-laranja-e-queijo-coalho.webp",
    "referenceNote": "Foto de referência de salada de beterraba e laranja; no app, também vai queijo coalho dourado.",
    "cropped": true
  },
  "omelete-aberta-de-palmito-e-pimenta-de-cheiro": {
    "work": "Tomato Cheese Omelette.jpg",
    "author": "Sumit Surai",
    "source": "https://commons.wikimedia.org/wiki/File:Tomato_Cheese_Omelette.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/omelete-aberta-de-palmito-e-pimenta-de-cheiro.webp",
    "referenceNote": "Foto de omelete com tomate e queijo; a versão aberta do app também leva palmito e pimenta-de-cheiro."
  },
  "peixe-em-crosta-de-farinha-de-mandioca": {
    "work": "Fish dish, Idstein.jpg",
    "author": "Gerda Arendt",
    "source": "https://commons.wikimedia.org/wiki/File:Fish_dish%2C_Idstein.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "image": "/assets/recipes/photos/peixe-em-crosta-de-farinha-de-mandioca.webp",
    "referenceNote": "Foto de filé de peixe empanado acompanhado de arroz e molho; no app, o filé é assado com crosta de mandioca e limão."
  },
  "omelete-de-forno-com-repolho-e-alho-poro": {
    "work": "Frittata slice.jpg",
    "author": "Dedda71",
    "source": "https://commons.wikimedia.org/wiki/File:Frittata_slice.jpg",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
    "image": "/assets/recipes/photos/omelete-de-forno-com-repolho-e-alho-poro.webp",
    "referenceNote": "Foto de referência de uma omelete espessa de espinafre e cebola; no app, a versão de forno leva repolho e alho-poró."
  },
  "caju-em-calda-curta-com-laranja": {
    "work": "Doce de caju Campo Maior (Piauí).JPG",
    "author": "Academia de letras de CM",
    "source": "https://commons.wikimedia.org/wiki/File:Doce_de_caju_Campo_Maior_%28Piau%C3%AD%29.JPG",
    "license": "CC BY 3.0 br",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/br/deed.en",
    "image": "/assets/recipes/photos/caju-em-calda-curta-com-laranja.webp",
    "cropped": true,
    "referenceNote": "Foto de referência de doce de caju de Campo Maior, escuro e com castanhas. A receita do app usa gomos de caju em calda de laranja, sem castanhas."
  },
  "batata-rustica-ao-forno": {
    "image": "/assets/recipes/photos/batata-rustica-ao-forno.webp",
    "work": "Crispy golden potato wedges on a baking tray ready for serving at home.jpg",
    "author": "Shixart1985 (Nenad Stojković)",
    "source": "https://commons.wikimedia.org/wiki/File:Crispy_golden_potato_wedges_on_a_baking_tray_ready_for_serving_at_home.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Batatas rústicas assadas; os temperos seguem a nossa receita."
  },
  "salmao-grelhado-com-salada-colorida": {
    "image": "/assets/recipes/photos/salmao-grelhado-com-salada-colorida.webp",
    "work": "Grilled Salmon Nicoise Salad.jpg",
    "author": "HarshLight",
    "source": "https://commons.wikimedia.org/wiki/File:Grilled_Salmon_Nicoise_Salad.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de salmão grelhado com salada niçoise. No app, a salada leva folhas, tomate e pepino."
  },
  "omelete-de-legumes-e-queijo-branco": {
    "image": "/assets/recipes/photos/omelete-de-legumes-e-queijo-branco.webp",
    "work": "Omelette de verduras.jpg",
    "author": "Pequeño mar",
    "source": "https://commons.wikimedia.org/wiki/File:Omelette_de_verduras.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de omelete de legumes. O queijo e os acompanhamentos podem variar."
  },
  "ovos-ao-molho-de-tomate-com-torradas": {
    "image": "/assets/recipes/photos/ovos-ao-molho-de-tomate-com-torradas.webp",
    "work": "Shakshoka.jpg",
    "author": "Chubbychef",
    "source": "https://commons.wikimedia.org/wiki/File:Shakshoka.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de ovos cozidos no molho de tomate, servidos com torradas no app."
  },
  "caldo-de-abobora-com-gengibre": {
    "image": "/assets/recipes/photos/caldo-de-abobora-com-gengibre.webp",
    "work": "Pumpkin soup with ginger and roasted pumpkin seeds.jpg",
    "author": "photonome",
    "source": "https://commons.wikimedia.org/wiki/File:Pumpkin_soup_with_ginger_and_roasted_pumpkin_seeds.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de caldo de abóbora com gengibre em outra apresentação, com sementes tostadas."
  },
  "peras-cozidas-com-laranja-e-canela": {
    "image": "/assets/recipes/photos/peras-cozidas-com-laranja-e-canela.webp",
    "work": "Poached pears.jpg",
    "author": "Misaochaaan",
    "source": "https://commons.wikimedia.org/wiki/File:Poached_pears.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "referenceNote": "Foto de peras cozidas; a versão do app é aromatizada com laranja e canela."
  },
  "salada-morna-de-grao-de-bico-e-batata-doce": {
    "image": "/assets/recipes/photos/salada-morna-de-grao-de-bico-e-batata-doce.webp",
    "work": "Colorful healthy Chickpea Salad.jpg",
    "author": "FitTasteTic",
    "source": "https://commons.wikimedia.org/wiki/File:Colorful_healthy_Chickpea_Salad.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de salada de grão-de-bico com queijo e vegetais. No app, ela é morna, leva batata-doce e não leva queijo."
  },
  "peixe-ao-molho-de-coco-e-pimentao": {
    "image": "/assets/recipes/photos/peixe-ao-molho-de-coco-e-pimentao.webp",
    "work": "Fish curry with coconut milk.jpg",
    "author": "Pushkar_Ekbote",
    "source": "https://commons.wikimedia.org/wiki/File:Fish_curry_with_coconut_milk.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de peixe preparado com leite de coco. A versão do app leva pimentão e tem temperos diferentes."
  },
  "arroz-de-panela-com-ervilha-e-cogumelos": {
    "image": "/assets/recipes/photos/arroz-de-panela-com-ervilha-e-cogumelos.webp",
    "work": "Risotto con Funghi e Piselli.jpg",
    "author": "DinaBenedettoFerrandina",
    "source": "https://commons.wikimedia.org/wiki/File:Risotto_con_Funghi_e_Piselli.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de arroz cremoso com cogumelos e ervilha. Siga o modo de preparo do app.",
    "cropped": true
  },
  "abobrinha-recheada-com-lentilha-e-mucarela": {
    "image": "/assets/recipes/photos/abobrinha-recheada-com-lentilha-e-mucarela.webp",
    "work": "Zucchini stuffed with vegetables.jpg",
    "author": "MOs810",
    "source": "https://commons.wikimedia.org/wiki/File:Zucchini_stuffed_with_vegetables.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "referenceNote": "Foto de abobrinha recheada. A versão do app leva lentilha e muçarela."
  },
  "polenta-mole-com-ragu-de-cogumelos": {
    "image": "/assets/recipes/photos/polenta-mole-com-ragu-de-cogumelos.webp",
    "work": "Polenta con funghi.jpg",
    "author": "FakirNL",
    "source": "https://commons.wikimedia.org/wiki/File:Polenta_con_funghi.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de polenta com cogumelos. A versão do app é servida bem cremosa."
  },
  "cuscuz-marroquino-com-brocolis-e-grao-de-bico": {
    "image": "/assets/recipes/photos/cuscuz-marroquino-com-brocolis-e-grao-de-bico.webp",
    "work": "Couscous with curried chickpeas.jpg",
    "author": "Stacy Spensley",
    "source": "https://commons.wikimedia.org/wiki/File:Couscous_with_curried_chickpeas.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de cuscuz com grão-de-bico. A versão do app leva brócolis e temperos diferentes."
  },
  "pao-com-caponata-de-berinjela-e-ricota": {
    "image": "/assets/recipes/photos/pao-com-caponata-de-berinjela-e-ricota.webp",
    "work": "Caponata.jpg",
    "author": "El Mono Español",
    "source": "https://commons.wikimedia.org/wiki/File:Caponata.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto da caponata de berinjela. Na receita do app, ela é servida no pão com ricota."
  },
  "batida-de-mamao-com-aveia-e-limao": {
    "image": "/assets/recipes/photos/batida-de-mamao-com-aveia-e-limao.webp",
    "work": "Batido de papaya.jpg",
    "author": "El Mono Español",
    "source": "https://commons.wikimedia.org/wiki/File:Batido_de_papaya.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de batida de mamão. Na versão do app, bata com aveia e limão."
  },
  "maca-assada-com-aveia-e-nozes": {
    "image": "/assets/recipes/photos/maca-assada-com-aveia-e-nozes.webp",
    "work": "Baked apples.jpg",
    "author": "Berser25",
    "source": "https://commons.wikimedia.org/wiki/File:Baked_apples.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de maçãs assadas. A cobertura do app leva aveia e nozes."
  },
  "abacaxi-grelhado-com-iogurte-e-hortela": {
    "image": "/assets/recipes/photos/abacaxi-grelhado-com-iogurte-e-hortela.webp",
    "work": "BBQ pineapple with lime at Avista (52893229568).jpg",
    "author": "Bex Walton",
    "source": "https://commons.wikimedia.org/wiki/File:BBQ_pineapple_with_lime_at_Avista_(52893229568).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de abacaxi grelhado. Na versão do app, sirva com iogurte e hortelã."
  },
  "creme-de-abacate-com-banana-e-cacau": {
    "image": "/assets/recipes/photos/creme-de-abacate-com-banana-e-cacau.webp",
    "work": "Avocado chocolate mousse (48839488586).jpg",
    "author": "Ella Olsson",
    "source": "https://commons.wikimedia.org/wiki/File:Avocado_chocolate_mousse_(48839488586).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de creme de abacate com chocolate. A versão do app leva banana e cacau."
  },
  "salada-de-frutas-com-calda-de-maracuja": {
    "image": "/assets/recipes/photos/salada-de-frutas-com-calda-de-maracuja.webp",
    "work": "Fresh Fruit Salad.jpg",
    "author": "Mervat Salman",
    "source": "https://commons.wikimedia.org/wiki/File:Fresh_Fruit_Salad.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de salada de frutas. A versão do app leva calda de maracujá."
  },
  "sardinha-acebolada-com-tomate": {
    "image": "/assets/recipes/photos/sardinha-acebolada-com-tomate.webp",
    "work": "Sardele tavë.jpg",
    "author": "MirelaAndoni",
    "source": "https://commons.wikimedia.org/wiki/File:Sardele_tav%C3%AB.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de sardinhas com tomate e cebola. A versão do app é preparada na panela."
  },
  "tapioca-de-queijo-minas-e-tomate": {
    "image": "/assets/recipes/photos/tapioca-de-queijo-minas-e-tomate.webp",
    "work": "Tapioca com queijo coalho 9354 orig.jpg",
    "author": "Silvagc",
    "source": "https://commons.wikimedia.org/wiki/File:Tapioca_com_queijo_coalho_9354_orig.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de tapioca recheada com queijo coalho. A receita do app usa queijo minas e tomate."
  },
  "arroz-mexido-com-cenoura-e-repolho": {
    "image": "/assets/recipes/photos/arroz-mexido-com-cenoura-e-repolho.webp",
    "work": "Vegetable fried rice with green peas and carrots.jpg",
    "author": "Gkm563",
    "source": "https://commons.wikimedia.org/wiki/File:Vegetable_fried_rice_with_green_peas_and_carrots.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "referenceNote": "Foto de arroz salteado com cenoura e ervilha. Na receita do app, usamos repolho no lugar da ervilha."
  },
  "paes-sirios-com-frango-e-molho-de-iogurte": {
    "image": "/assets/recipes/photos/paes-sirios-com-frango-e-molho-de-iogurte.webp",
    "work": "Fafa's chicken pita.jpg",
    "author": "JIP",
    "source": "https://commons.wikimedia.org/wiki/File:Fafa%27s_chicken_pita.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de pão sírio recheado com frango. Use o molho de iogurte indicado na receita."
  },
  "batata-recheada-com-brocolis-e-cottage": {
    "image": "/assets/recipes/photos/batata-recheada-com-brocolis-e-cottage.webp",
    "work": "Stuffed potatoes.jpg",
    "author": "Bearas",
    "source": "https://commons.wikimedia.org/wiki/File:Stuffed_potatoes.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de batatas recheadas. No app, o recheio leva brócolis e cottage."
  },
  "biscoito-de-banana-e-coco-com-aveia": {
    "image": "/assets/recipes/photos/biscoito-de-banana-e-coco-com-aveia.webp",
    "work": "Banana oatmeal chocolate chip cookies.jpg",
    "author": "Keith McDuffee",
    "source": "https://commons.wikimedia.org/wiki/File:Banana_oatmeal_chocolate_chip_cookies.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de biscoitos de banana e aveia com chocolate. No app, a versão leva coco."
  },
  "espetinhos-de-tomate-minas-e-manjericao": {
    "image": "/assets/recipes/photos/espetinhos-de-tomate-minas-e-manjericao.webp",
    "work": "Caprese salad skewer appetizers.jpg",
    "author": "Larry Hoffman",
    "source": "https://commons.wikimedia.org/wiki/File:Caprese_salad_skewer_appetizers.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de espetinhos caprese com tomate e manjericão. No app, usamos queijo minas em vez de muçarela."
  },
  "macaxeira-dourada-com-queijo-de-coalho": {
    "image": "/assets/recipes/photos/macaxeira-dourada-com-queijo-de-coalho.webp",
    "work": "Fried cassava.jpg",
    "author": "Mauro Cateb",
    "source": "https://commons.wikimedia.org/wiki/File:Fried_cassava.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "referenceNote": "A foto mostra macaxeira dourada; na receita, ela é servida também com queijo coalho."
  },
  "granola-de-castanha-do-para-cacau-e-coco": {
    "image": "/assets/recipes/photos/granola-de-castanha-do-para-cacau-e-coco.webp",
    "work": "1 Granola.jpg",
    "author": "LironOmri12",
    "source": "https://commons.wikimedia.org/wiki/File:1_Granola.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "referenceNote": "A foto mostra granola com frutas frescas; a receita do app leva castanha-do-pará, cacau e coco."
  },
  "biscoito-de-polvilho-e-queijo-de-forno": {
    "image": "/assets/recipes/photos/biscoito-de-polvilho-e-queijo-de-forno.webp",
    "work": "Biscoito de Polvilho.jpg",
    "author": "Alex Braha Stoll",
    "source": "https://commons.wikimedia.org/wiki/File:Biscoito_de_Polvilho.jpg",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "referenceNote": "A foto mostra biscoito de polvilho tradicional em argola; esta versão leva também queijo."
  },
  "chips-de-batata-doce-com-limao-e-alecrim": {
    "image": "/assets/recipes/photos/chips-de-batata-doce-com-limao-e-alecrim.webp",
    "work": "Argentine Sweet Potato Chips with Sugar and Salt.png",
    "author": "Horacio Cambeiro",
    "source": "https://commons.wikimedia.org/wiki/File:Argentine_Sweet_Potato_Chips_with_Sugar_and_Salt.png",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "referenceNote": "A foto mostra chips de batata-doce com outro tempero; esta versão leva limão e alecrim."
  },
  "sanduiche-de-ovo-e-vinagrete-de-pimentao": {
    "image": "/assets/recipes/photos/sanduiche-de-ovo-e-vinagrete-de-pimentao.webp",
    "work": "Egg salad sandwich.jpg",
    "author": "jill, jellidonut... whatever from Raleigh, NC, USA",
    "source": "https://commons.wikimedia.org/wiki/File:Egg_salad_sandwich.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "referenceNote": "Foto de referência de sanduíche de ovo picado com acompanhamentos; o recheio desta receita leva vinagrete de pimentão."
  },
  "tapioca-rendada-de-banana-amendoim-e-cacau": {
    "image": "/assets/recipes/photos/tapioca-rendada-de-banana-amendoim-e-cacau.webp",
    "work": "Tapioca do Alto da Sé - Olinda-PE.jpg",
    "author": "Anizio (Olinda) da Silva",
    "source": "https://commons.wikimedia.org/wiki/File:Tapioca_do_Alto_da_S%C3%A9_-_Olinda-PE.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "referenceNote": "A foto mostra uma tapioca pernambucana com outro recheio; esta versão é de banana, amendoim e cacau."
  },
  "sopa-de-macarrao-com-batata-e-cenoura": {
    "image": "/assets/recipes/photos/sopa-de-macarrao-com-batata-e-cenoura.webp",
    "work": "Liat Portal for Foodie Disorder - Minestrone Soup.jpg",
    "author": "HaJunkiyada",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Minestrone_Soup.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de sopa de legumes com massa, em uma versão diferente. No app usamos macarrão curto, batata e cenoura."
  },
  "bolinho-de-feijao-na-frigideira": {
    "image": "/assets/recipes/photos/bolinho-de-feijao-na-frigideira.webp",
    "work": "FryingBeanBurgers.JPG",
    "author": "Simon Speed",
    "source": "https://commons.wikimedia.org/wiki/File:FryingBeanBurgers.JPG",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "referenceNote": "Foto de bolinhos de feijão dourados na frigideira. A versão do app usa feijão já cozido e forma bolinhos menores."
  },
  "banana-em-calda-de-laranja": {
    "image": "/assets/recipes/photos/banana-em-calda-de-laranja.webp",
    "work": "Pisang Setup.jpg",
    "author": "Dr.Francostein1975",
    "source": "https://commons.wikimedia.org/wiki/File:Pisang_Setup.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de banana em calda. No app a calda é feita com suco de laranja."
  },
  "mamao-com-limao-e-farofinha-de-coco": {
    "image": "/assets/recipes/photos/mamao-com-limao-e-farofinha-de-coco.webp",
    "work": "Papaya cubes.jpg",
    "author": "Evening42",
    "source": "https://commons.wikimedia.org/wiki/File:Papaya_cubes.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de mamão em cubos. No app, sirva com limão e coco dourado."
  },
  "bowl-de-lentilha-com-arroz-integral": {
    "image": "/assets/recipes/photos/bowl-de-lentilha-com-arroz-integral.webp",
    "work": "Liat Portal for Foodie Disorder - Mujaddara.jpg",
    "author": "HaJunkiyada",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Mujaddara.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de arroz com lentilhas. No app usamos arroz integral, cenoura, tomate e cheiro-verde."
  },
  "iogurte-com-banana-aveia-e-canela": {
    "image": "/assets/recipes/photos/iogurte-com-banana-aveia-e-canela.webp",
    "work": "Banana and yogurt.jpg",
    "author": "Fatimah Bello",
    "source": "https://commons.wikimedia.org/wiki/File:Banana_and_yogurt.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de banana com iogurte. Na versão do app, finalize com aveia e canela."
  },
  "tilapia-assada-com-abobora-e-abobrinha": {
    "image": "/assets/recipes/photos/tilapia-assada-com-abobora-e-abobrinha.webp",
    "work": "Liat Portal for Foodie Disorder - Tilapia with roasted zucchini and sweet potato.jpg",
    "author": "HaJunkiyada",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Tilapia_with_roasted_zucchini_and_sweet_potato.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de tilápia com abobrinha e batata-doce assadas. Na receita do app, usamos abóbora no lugar da batata-doce."
  },
  "iogurte-com-mamao-chia-e-castanha": {
    "image": "/assets/recipes/photos/iogurte-com-mamao-chia-e-castanha.webp",
    "work": "Daily rooftop breakfast (yogurt with papaya) (50954624866).jpg",
    "author": "Sharon Hahn Darlin",
    "source": "https://commons.wikimedia.org/wiki/File:Daily_rooftop_breakfast_(yogurt_with_papaya)_(50954624866).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de iogurte com mamão; no app, finalize com chia e castanha.",
    "cropped": true
  },
  "tigela-de-manga-iogurte-e-coco": {
    "image": "/assets/recipes/photos/tigela-de-manga-iogurte-e-coco.webp",
    "work": "Mango with yogurt (42753192754).jpg",
    "author": "Vee Satayamas",
    "source": "https://commons.wikimedia.org/wiki/File:Mango_with_yogurt_(42753192754).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de manga com iogurte. No app, sirva com coco dourado."
  },
  "feijao-fradinho-com-atum-e-vinagrete": {
    "image": "/assets/recipes/photos/feijao-fradinho-com-atum-e-vinagrete.webp",
    "work": "Salad with beans and tuna.jpg",
    "author": "JIP",
    "source": "https://commons.wikimedia.org/wiki/File:Salad_with_beans_and_tuna.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de salada de feijão e atum. A receita do app combina feijão-fradinho e vinagrete."
  },
  "sopa-de-feijao-com-couve-e-macarrao": {
    "image": "/assets/recipes/photos/sopa-de-feijao-com-couve-e-macarrao.webp",
    "work": "Pasta e fagioli rapida.jpg",
    "author": "walimai73",
    "source": "https://commons.wikimedia.org/wiki/File:Pasta_e_fagioli_rapida.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de sopa italiana de feijão com macarrão. A versão do app leva couve e usa parte do feijão batido."
  },
  "tofu-dourado-com-legumes-e-gergelim": {
    "image": "/assets/recipes/photos/tofu-dourado-com-legumes-e-gergelim.webp",
    "work": "Stir Fried Tofu.jpg",
    "author": "PaulMondal",
    "source": "https://commons.wikimedia.org/wiki/File:Stir_Fried_Tofu.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de tofu salteado com vegetais. A receita do app leva gergelim e um molho cítrico."
  },
  "frittata-de-batata-e-alho-poro": {
    "image": "/assets/recipes/photos/frittata-de-batata-e-alho-poro.webp",
    "work": "-2019-10-27 Potato & onion frittata, Cromer.JPG",
    "author": "Kolforn (Wikimedia)",
    "source": "https://commons.wikimedia.org/wiki/File:-2019-10-27_Potato_%26_onion_frittata%2C_Cromer.JPG",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de frittata de batata e cebola. No app, usamos alho-poró."
  },
  "pipoca-com-paprica-defumada": {
    "image": "/assets/recipes/photos/pipoca-com-paprica-defumada.webp",
    "work": "Popcorn.jpg",
    "author": "Logicaldisaster~commonswiki",
    "source": "https://commons.wikimedia.org/wiki/File:Popcorn.jpg",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "referenceNote": "Foto de pipoca de panela. A versão do app é temperada com páprica defumada e orégano."
  },
  "bolinho-de-cenoura-e-aveia-de-frigideira": {
    "image": "/assets/recipes/photos/bolinho-de-cenoura-e-aveia-de-frigideira.webp",
    "work": "Carrot & Chickpea Fritters.jpg",
    "author": "HarshLight",
    "source": "https://commons.wikimedia.org/wiki/File:Carrot_%26_Chickpea_Fritters.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de bolinhos de cenoura com grão-de-bico. A versão do app usa aveia e queijo."
  },
  "abobrinha-de-panela-com-ovos": {
    "image": "/assets/recipes/photos/abobrinha-de-panela-com-ovos.webp",
    "work": "Liat Portal for Foodie Disorder - Shakshuka cooked at home.jpg",
    "author": "HaJunkiyada",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Shakshuka_cooked_at_home.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de ovos cozidos em molho de tomate. Na versão do app, o refogado leva cubos de abobrinha."
  },
  "arroz-integral-feijao-preto-e-couve": {
    "image": "/assets/recipes/photos/arroz-integral-feijao-preto-e-couve.webp",
    "work": "Rice, beans and vegetables in Brazil.jpg",
    "author": "Mike Peel (www.mikepeel.net)",
    "source": "https://commons.wikimedia.org/wiki/File:Rice%2C_beans_and_vegetables_in_Brazil.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto brasileira de arroz, feijão e legumes. A versão do app usa arroz integral, feijão preto e couve com alho."
  },
  "torradas-com-pasta-de-ervilha-e-hortela": {
    "image": "/assets/recipes/photos/torradas-com-pasta-de-ervilha-e-hortela.webp",
    "work": "Mushy peas with mint sauce.jpg",
    "author": "Secretlondon",
    "source": "https://commons.wikimedia.org/wiki/File:Mushy_peas_with_mint_sauce.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de pasta de ervilha com hortelã. No app, ela é servida sobre torradas."
  },
  "banana-quente-com-cacau-e-castanha": {
    "image": "/assets/recipes/photos/banana-quente-com-cacau-e-castanha.webp",
    "work": "Fried Plantains.jpg",
    "author": "Moralesnesimi",
    "source": "https://commons.wikimedia.org/wiki/File:Fried_Plantains.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de bananas douradas. No app, a banana é finalizada com cacau e castanhas."
  },
  "copinhos-de-morango-com-ricota-e-cacau": {
    "image": "/assets/recipes/photos/copinhos-de-morango-com-ricota-e-cacau.webp",
    "work": "Stawberries and whipped cream.jpg",
    "author": "Hannah Clover",
    "source": "https://commons.wikimedia.org/wiki/File:Stawberries_and_whipped_cream.jpg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "referenceNote": "Foto de morangos com creme. Na versão do app, usamos ricota, montamos em copinhos e finalizamos com cacau."
  },
  "tapioca-com-banana-e-canela": {
    "image": "/assets/recipes/photos/tapioca-com-banana-e-canela.webp",
    "work": "Tapioca com Queijo e Banana @ Pousada Patacho (6938028057).jpg",
    "author": "Wagner Tamanaha",
    "source": "https://commons.wikimedia.org/wiki/File:Tapioca_com_Queijo_e_Banana_%40_Pousada_Patacho_(6938028057).jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de tapioca recheada com banana e queijo. Na versão do app, o recheio é de banana com canela, sem queijo."
  },
  "quibe-de-abobora-e-trigo-com-hortela": {
    "image": "/assets/recipes/photos/quibe-de-abobora-e-trigo-com-hortela.webp",
    "work": "الكبة بالصينية.jpg",
    "author": "El Mono Español",
    "source": "https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D9%83%D8%A8%D8%A9_%D8%A8%D8%A7%D9%84%D8%B5%D9%8A%D9%86%D9%8A%D8%A9.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de quibe de travessa. A receita do app é vegetariana e usa abóbora, trigo e hortelã."
  },
  "mingau-de-fuba-com-banana": {
    "image": "/assets/recipes/photos/mingau-de-fuba-com-banana.webp",
    "work": "Cornmeal mush.jpg",
    "author": "David Orban",
    "source": "https://commons.wikimedia.org/wiki/File:Cornmeal_mush.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de um preparo firme de fubá (polenta). No app, cozinhe com leite para obter mingau cremoso e adoce com banana.",
    "cropped": true
  },
  "pure-de-abobora-com-carne-moida": {
    "image": "/assets/recipes/photos/pure-de-abobora-com-carne-moida.webp",
    "work": "Liat Portal for Foodie Disorder - Steak with butternut squash mash and vegetables.jpg",
    "author": "Liat Portal (HaJunkiyada)",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Steak_with_butternut_squash_mash_and_vegetables.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de purê de abóbora servido com carne. No app, usamos carne moída refogada com tomate, em vez de bife."
  },
  "couve-com-alho-e-ovo-cozido": {
    "image": "/assets/recipes/photos/couve-com-alho-e-ovo-cozido.webp",
    "work": "Vegetables salad garnished with boiled eggs.jpg",
    "author": "Halima Waziri",
    "source": "https://commons.wikimedia.org/wiki/File:Vegetables_salad_garnished_with_boiled_eggs.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de verduras com ovo cozido. No app, a couve é fininha e refogada com alho, não uma salada."
  },
  "sanduiche-de-cenoura-com-repolho-crocante": {
    "image": "/assets/recipes/photos/sanduiche-de-cenoura-com-repolho-crocante.webp",
    "work": "Tricolor Vegitarian Sandwitch.jpg",
    "author": "Sreejith.K.S",
    "source": "https://commons.wikimedia.org/wiki/File:Tricolor_Vegitarian_Sandwitch.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de sanduíche de vegetais em outra apresentação. Na versão do app, use pão francês com cenoura, repolho e molho de limão."
  },
  "creme-de-banana-com-amendoim-torrado": {
    "image": "/assets/recipes/photos/creme-de-banana-com-amendoim-torrado.webp",
    "work": "Banana pudding, homemade.jpg",
    "author": "Stu Spivack",
    "source": "https://commons.wikimedia.org/wiki/File:Banana_pudding%2C_homemade.jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de creme de banana com biscoitos. No app, não usamos biscoitos: a banana vai ao fogo e é servida com amendoim torrado."
  },
  "crepioca-de-espinafre-e-ricota": {
    "image": "/assets/recipes/photos/crepioca-de-espinafre-e-ricota.webp",
    "work": "Omlette with cheese, pine nuts and spinach (6058121433).jpg",
    "author": "Luca Nebuloni",
    "source": "https://commons.wikimedia.org/wiki/File:Omlette_with_cheese%2C_pine_nuts_and_spinach_(6058121433).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de massa de ovo com queijo e espinafre. Na versão do app, usamos goma de tapioca e ricota."
  },
  "sanduiche-quente-de-banana-e-queijo-minas": {
    "image": "/assets/recipes/photos/sanduiche-quente-de-banana-e-queijo-minas.webp",
    "work": "Elvis Banana and Peanut Butter Sandwiches.jpg",
    "author": "Caballero1967",
    "source": "https://commons.wikimedia.org/wiki/File:Elvis_Banana_and_Peanut_Butter_Sandwiches.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de sanduíche tostado com banana e pasta de amendoim. No app, o recheio leva queijo minas, sem pasta de amendoim."
  },
  "carne-moida-com-quiabo-e-tomate": {
    "image": "/assets/recipes/photos/carne-moida-com-quiabo-e-tomate.webp",
    "work": "Bamya (etli).jpg",
    "author": "E4024",
    "source": "https://commons.wikimedia.org/wiki/File:Bamya_(etli).jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de quiabo cozido com carne e tomate. Na versão do app, a carne é moída."
  },
  "creme-gelado-de-manga-com-maracuja": {
    "image": "/assets/recipes/photos/creme-gelado-de-manga-com-maracuja.webp",
    "work": "Layered mango mousse cup.jpg",
    "author": "Cloud2225",
    "source": "https://commons.wikimedia.org/wiki/File:Layered_mango_mousse_cup.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de creme de manga em copinho. A receita do app usa iogurte e polpa de maracujá."
  },
  "frango-desfiado-com-pure-de-aipim": {
    "image": "/assets/recipes/photos/frango-desfiado-com-pure-de-aipim.webp",
    "work": "Mashed potatoes with chicken kheema.jpg",
    "author": "Cloud2225",
    "source": "https://commons.wikimedia.org/wiki/File:Mashed_potatoes_with_chicken_kheema.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de frango preparado em pedaços pequenos com purê de batata. No app, o frango é desfiado e o purê é de aipim."
  },
  "maca-com-pasta-de-amendoim-e-granola": {
    "image": "/assets/recipes/photos/maca-com-pasta-de-amendoim-e-granola.webp",
    "work": "Liat Portal for Foodie Disorder - Apple slices with honey for Rosh Hashanah.jpg",
    "author": "Liat Portal (HaJunkiyada)",
    "source": "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Apple_slices_with_honey_for_Rosh_Hashanah.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "referenceNote": "Foto de maçã fatiada servida com mel. No app, acompanha pasta de amendoim, granola e canela."
  },
  "arroz-cremoso-de-espinafre-e-feijao-branco": {
    "image": "/assets/recipes/photos/arroz-cremoso-de-espinafre-e-feijao-branco.webp",
    "work": "Risotto of leek, mushroom, pea, spinach - Relish Food Store AUD14 (4139673555).jpg",
    "author": "Alpha",
    "source": "https://commons.wikimedia.org/wiki/File:Risotto_of_leek%2C_mushroom%2C_pea%2C_spinach_-_Relish_Food_Store_AUD14_(4139673555).jpg",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "referenceNote": "Foto de arroz cremoso com espinafre, ervilha e cogumelo. No app, usamos feijão-branco e limão no lugar dos outros vegetais."
  },
  "wrap-de-couve-com-queijo-e-cenoura": {
    "image": "/assets/recipes/photos/wrap-de-couve-com-queijo-e-cenoura.webp",
    "work": "Lettuce Wraps (4104199855).jpg",
    "author": "Vegan Feast Catering",
    "source": "https://commons.wikimedia.org/wiki/File:Lettuce_Wraps_(4104199855).jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "referenceNote": "Foto de wrap de alface servido aberto, com outro recheio. No app, enrole folhas de couve com queijo minas, cenoura e pepino."
  }
};

export function recipePhoto(title: string): RecipePhoto | undefined {
  const key = recipeSlug(title);
  return Object.prototype.hasOwnProperty.call(recipePhotos,key) ? recipePhotos[key] : undefined;
}
