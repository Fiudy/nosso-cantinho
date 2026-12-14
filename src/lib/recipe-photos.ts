import { recipeSlug } from './screens.ts';

export type RecipePhoto = { image:string; work:string; author:string; source:string; license:string; licenseUrl:string; cropped?:boolean };

// Framing and the WebP conversion do not imply that the original photographer endorses our app.
export const recipePhotos: Readonly<Record<string,RecipePhoto>> = {
  "mini-sanduiches-de-pate-de-atum": {
    "image": "/assets/recipes/photos/mini-sanduiches-de-pate-de-atum.webp",
    "work": "Tuna sandwich.jpg",
    "author": "Le living and co",
    "source": "https://commons.wikimedia.org/wiki/File:Tuna_sandwich.jpg",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
  },
  "creme-gelado-de-manga-com-maracuja": {
    "image": "/assets/recipes/photos/creme-gelado-de-manga-com-maracuja.webp",
    "work": "Mango cup.jpg",
    "author": "E4024",
    "source": "https://commons.wikimedia.org/wiki/File:Mango_cup.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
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
  }
};

export function recipePhoto(title: string): RecipePhoto | undefined {
  const key = recipeSlug(title);
  return Object.prototype.hasOwnProperty.call(recipePhotos,key) ? recipePhotos[key] : undefined;
}
