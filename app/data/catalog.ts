export type ProductCategory = "sweets" | "gifts" | "seasonal";

export type CatalogProduct = {
  id: string;
  category: ProductCategory;
  price: string;
  image: string;
  tag: {
    es: string;
    en: string;
  };
  name: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
};

export const catalogProducts: CatalogProduct[] = [
  {
    id: "macarons-clasicos",
    category: "sweets",
    price: "$24",
    image: "/images/catalog/macarons-clasicos.jpg",
    tag: {
      es: "Favorito",
      en: "Favorite",
    },
    name: {
      es: "Macarons Clasicos",
      en: "Classic Macarons",
    },
    description: {
      es: "Caja surtida con sabores suaves y elegantes.",
      en: "Assorted box with soft and elegant flavors.",
    },
  },
  {
    id: "mini-cheesecake",
    category: "sweets",
    price: "$18",
    image: "/images/catalog/mini-cheesecake.jpg",
    tag: {
      es: "Nuevo",
      en: "New",
    },
    name: {
      es: "Mini Cheesecake",
      en: "Mini Cheesecake",
    },
    description: {
      es: "Postre cremoso ideal para regalos y eventos.",
      en: "Creamy dessert ideal for gifts and events.",
    },
  },
  {
    id: "caja-dulce-mixta",
    category: "gifts",
    price: "$32",
    image: "/images/catalog/caja-dulce-mixta.jpg",
    tag: {
      es: "Especial",
      en: "Special",
    },
    name: {
      es: "Caja Dulce Mixta",
      en: "Mixed Sweet Box",
    },
    description: {
      es: "Seleccion especial con macarons y otros detalles.",
      en: "Special selection with macarons and other details.",
    },
  },
  {
    id: "galletas-artesanales",
    category: "seasonal",
    price: "$15",
    image: "/images/catalog/galletas-artesanales.jpg",
    tag: {
      es: "Popular",
      en: "Popular",
    },
    name: {
      es: "Galletas Artesanales",
      en: "Artisan Cookies",
    },
    description: {
      es: "Horneadas con estilo casero y presentacion premium.",
      en: "Baked with a homemade feel and premium presentation.",
    },
  },
];
