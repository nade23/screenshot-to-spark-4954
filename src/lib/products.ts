export type ProductImage = { src: string; alt: string; width: number; height: number };

export type Product = {
  slug: string;
  name: string;
  category: "face" | "body" | "supplement";
  tagline: string;
  image: string;
  images: ProductImage[];
  size: string | null;
  price: string | null;
  description: string | null;
  ingredients: string | null;
  directions: string | null;
  available: boolean;
  comingSoon: boolean;
  allowBag?: boolean;
};

// Owner-approved packaging facts only; photography does not enable purchasing.
const pending = { price: null, directions: null, available: false, comingSoon: true };
export const products: Product[] = [
  {
    ...pending,
    slug: "exfoliating-peeling-oil",
    price: "$78.99",
    allowBag: true,
    name: "Extra Exfoliating Peeling Oil",
    category: "body",
    tagline: "",
    image: "/products/purete-extra-exfoliating-peeling-oil-01-bottle.webp",
    images: [
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-01-bottle.webp",
        alt: "Extra Exfoliating Peeling Oil bottle with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-02-lifestyle.webp",
        alt: "Woman holding Extra Exfoliating Peeling Oil in warm sunlight",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-03-texture.webp",
        alt: "Extra Exfoliating Peeling Oil texture and packaging",
        width: 1122,
        height: 1402,
      },
    ],
    size: "8 fl oz / 236 mL",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "night-repair-facial-oil",
    price: "$75.99",
    allowBag: true,
    name: "Night Repair Facial Oil",
    category: "face",
    tagline: "Blue tansy + retinol",
    image: "/products/purete-night-repair-facial-oil-04-vanity.webp",
    images: [
      {
        src: "/products/purete-night-repair-facial-oil-04-vanity.webp",
        alt: "Night Repair Facial Oil bottle on a vanity",
        width: 1012,
        height: 1555,
      },
      {
        src: "/products/purete-night-repair-facial-oil-01-bottle.webp",
        alt: "Night Repair Facial Oil bottle with PURET\u00c9 label",
        width: 1012,
        height: 1554,
      },
      {
        src: "/products/purete-night-repair-facial-oil-02-application.webp",
        alt: "Woman applying Night Repair Facial Oil to her cheek",
        width: 1024,
        height: 1536,
      },
      {
        src: "/products/purete-night-repair-facial-oil-03-bedside.webp",
        alt: "Night Repair Facial Oil bottle on a bedside table",
        width: 1012,
        height: 1555,
      },
      {
        src: "/products/purete-night-repair-facial-oil-05-sunlight.webp",
        alt: "Night Repair Facial Oil bottle in sunlight",
        width: 1199,
        height: 1312,
      },
    ],
    size: "4 fl oz",
    description: null,
    ingredients: "Blue tansy + retinol",
  },
  {
    ...pending,
    slug: "baobab-body-oil",
    price: "$65.99",
    allowBag: true,
    name: "Baobab Body Oil",
    category: "body",
    tagline: "Vitamin E + hyaluronic acid",
    image: "/products/purete-baobab-body-oil-01-bottle.webp",
    images: [
      {
        src: "/products/purete-baobab-body-oil-01-bottle.webp",
        alt: "Baobab Body Oil bottle with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-baobab-body-oil-02-application.webp",
        alt: "Woman applying Baobab Body Oil to her arm",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-baobab-body-oil-03-bedside.webp",
        alt: "Baobab Body Oil bottle on a bedside table",
        width: 1012,
        height: 1554,
      },
    ],
    size: "4 fl oz",
    description: null,
    ingredients: "Vitamin E + hyaluronic acid",
  },
  {
    ...pending,
    slug: "strong-dark-knuckle-serum",
    price: "$55.99",
    allowBag: true,
    name: "Strong Dark Knuckle Serum",
    category: "body",
    tagline: "",
    image: "/products/purete-strong-dark-knuckle-serum-04-sunlight.webp",
    images: [
      {
        src: "/products/purete-strong-dark-knuckle-serum-04-sunlight.webp",
        alt: "Strong Dark Knuckle Serum bottle in sunlight",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-strong-dark-knuckle-serum-01-bottle.webp",
        alt: "Strong Dark Knuckle Serum bottle with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-strong-dark-knuckle-serum-02-application.webp",
        alt: "Woman applying Strong Dark Knuckle Serum to the back of her hand",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-strong-dark-knuckle-serum-03-texture.webp",
        alt: "Strong Dark Knuckle Serum texture and packaging",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-strong-dark-knuckle-serum-05-bedside.webp",
        alt: "Strong Dark Knuckle Serum bottle on a bedside table",
        width: 1012,
        height: 1554,
      },
    ],
    size: "4 fl oz",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "blue-nila-face-scrub",
    price: "$39.99",
    allowBag: true,
    name: "Blue Nila Face Scrub",
    category: "face",
    tagline: "",
    image: "/products/purete-blue-nila-face-scrub-01-jar.webp",
    images: [
      {
        src: "/products/purete-blue-nila-face-scrub-01-jar.webp",
        alt: "Blue Nila Face Scrub jar with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-blue-nila-face-scrub-02-application.webp",
        alt: "Woman applying Blue Nila Face Scrub to her cheek",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-blue-nila-face-scrub-03-texture.webp",
        alt: "Blue Nila Face Scrub texture and packaging",
        width: 1122,
        height: 1402,
      },
    ],
    size: "250 g",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "radiant-day-cream",
    price: "$45.99",
    allowBag: true,
    name: "Radiant Day Cream",
    category: "face",
    tagline: "",
    image: "/products/purete-radiant-day-cream-01-jar.webp",
    images: [
      {
        src: "/products/purete-radiant-day-cream-01-jar.webp",
        alt: "Radiant Day Cream jar with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-radiant-day-cream-02-application.webp",
        alt: "Woman applying Radiant Day Cream to her cheek",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-radiant-day-cream-03-texture.webp",
        alt: "Radiant Day Cream texture and packaging",
        width: 1122,
        height: 1402,
      },
    ],
    size: "50 g",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "night-renewal-cream",
    price: "$45.99",
    allowBag: true,
    name: "Night Renewal Cream",
    category: "face",
    tagline: "",
    image: "/products/purete-night-renewal-cream-01-jar.webp",
    images: [
      {
        src: "/products/purete-night-renewal-cream-01-jar.webp",
        alt: "Night Renewal Cream jar with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-night-renewal-cream-02-application.webp",
        alt: "Woman applying Night Renewal Cream to her cheek",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-night-renewal-cream-03-texture.webp",
        alt: "Night Renewal Cream texture and packaging",
        width: 1122,
        height: 1402,
      },
    ],
    size: "50 g",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "glutathione-gummies",
    price: "$79.99",
    allowBag: true,
    name: "Glutathione Gummies",
    category: "supplement",
    tagline: "Dietary supplement",
    image: "/products/purete-glutathione-gummies-01-bottle.webp",
    images: [
      {
        src: "/products/purete-glutathione-gummies-01-bottle.webp",
        alt: "Glutathione Gummies bottle with PURET\u00c9 label",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-glutathione-gummies-02-lifestyle.webp",
        alt: "Woman holding a gummy beside the Glutathione Gummies bottle",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-glutathione-gummies-03-open-bottle.webp",
        alt: "Glutathione Gummies open bottle with gummies",
        width: 1122,
        height: 1402,
      },
    ],
    size: "60 gummies",
    description: "Dietary supplement",
    ingredients: null,
  },
  {
    ...pending,
    slug: "papaya-glutathione-brightening-foam-body-wash",
    price: "$25.99",
    allowBag: true,
    name: "Papaya Glutathione Brightening Foam Body Wash",
    category: "body",
    tagline: "",
    image: "/products/purete-papaya-glutathione-brightening-foam-body-wash-01-bottle.webp",
    images: [
      {
        src: "/products/purete-papaya-glutathione-brightening-foam-body-wash-01-bottle.webp",
        alt: "PURETÉ Papaya Glutathione Brightening Foam Body Wash in a white bottle with a gold pump",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-papaya-glutathione-brightening-foam-body-wash-02-application.webp",
        alt: "A woman holding the PURETÉ body wash with foam in her palm",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-papaya-glutathione-brightening-foam-body-wash-03-papaya.webp",
        alt: "PURETÉ body wash beside fresh papaya and a swirl of foam",
        width: 1122,
        height: 1402,
      },
    ],
    size: "8 fl oz / 237 mL",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "face-toner",
    price: "$35.99",
    allowBag: true,
    name: "Glutathione Face Toner",
    category: "face",
    tagline: "",
    image: "/products/purete-face-toner-01-bottle.webp",
    images: [
      {
        src: "/products/purete-face-toner-01-bottle.webp",
        alt: "PURETÉ Glutathione Face Toner in a white 200 mL bottle with gold cap",
        width: 1122,
        height: 1402
      },
      {
        src: "/products/purete-face-toner-02-application.webp",
        alt: "Woman applying toner to her cheek with a cotton pad",
        width: 1122,
        height: 1402
      },
      {
        src: "/products/purete-face-toner-03-detail.webp",
        alt: "Toner dripping onto a cotton pad",
        width: 1122,
        height: 1402
      }
    ],
    size: "6.76 fl oz / 200 mL",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "glow-sunscreen",
    price: "$42.99",
    allowBag: true,
    name: "Glow Sunscreen SPF 50",
    category: "face",
    tagline: "",
    image: "/products/purete-glow-sunscreen-01-tube.webp",
    images: [
      {
        src: "/products/purete-glow-sunscreen-01-tube.webp",
        alt: "PURETÉ Glow Sunscreen SPF 50 in a white 90 mL tube",
        width: 1122,
        height: 1402
      },
      {
        src: "/products/purete-glow-sunscreen-02-application.webp",
        alt: "Woman applying PURETÉ Glow Sunscreen to her cheek",
        width: 1122,
        height: 1402
      },
      {
        src: "/products/purete-glow-sunscreen-03-texture.webp",
        alt: "Glow Sunscreen beside a swipe of cream on stone",
        width: 1122,
        height: 1402
      }
    ],
    size: "3 fl oz / 90 mL",
    description: null,
    ingredients: null,
  },
  {
    ...pending,
    slug: "radiance-booster-serum",
    name: "Radiance Booster Serum",
    category: "face",
    price: "$55.00",
    size: "100 mL",
    allowBag: true,
    tagline: "Intensive Brightening Complex",
    image: "/products/purete-radiance-booster-serum-01-bottle.webp",
    images: [
      { src: "/products/purete-radiance-booster-serum-01-bottle.webp", alt: "PURETÉ Radiance Booster Serum in a white 100 mL bottle with a gold pump", width: 1122, height: 1402 },
      { src: "/products/purete-radiance-booster-serum-02-texture.webp", alt: "Radiance Booster Serum beside clear serum drops on stone", width: 1122, height: 1402 },
      { src: "/products/purete-radiance-booster-serum-03-application.webp", alt: "Woman dispensing Radiance Booster Serum into her palm", width: 1122, height: 1402 },
    ],
    description: "A brightening serum for uneven-looking skin on the face, neck and décolleté. The formula pairs reduced glutathione, tranexamic acid and alpha arbutin with glycerin and hyaluronic acid for a hydrated, radiant look.",
    ingredients: "Selected ingredients only: Bilberry extract, reduced glutathione, tranexamic acid, bakuchiol, ascorbic acid, glycerin, niacinamide, kojic acid, Centella asiatica, mulberry root extract, hyaluronic acid and alpha arbutin. Contains fragrance.",
    directions: "Patch test before first use. After cleansing, apply to areas of uneven tone on the face, neck and décolleté. Follow with moisturizer and use sunscreen in the morning.",
  },
  {
    ...pending,
    slug: "body-lotion",
    name: "Brightening Body Lotion",
    category: "body",
    price: "$110.00",
    size: "8 fl oz / 236 mL",
    allowBag: true,
    tagline: "Hydrate • Brighten • Glow",
    image: "/products/purete-body-lotion-01-vanity.webp",
    images: [
      { src: "/products/purete-body-lotion-01-vanity.webp", alt: "PURETÉ Brightening Body Lotion on a marble vanity beside white flowers", width: 1122, height: 1402 },
      { src: "/products/purete-body-lotion-02-texture.webp", alt: "Brightening Body Lotion beside a swipe of lotion on stone", width: 1122, height: 1402 },
      { src: "/products/purete-body-lotion-03-application.webp", alt: "Woman applying Brightening Body Lotion to her upper arm", width: 1122, height: 1402 },
      { src: "/products/purete-body-lotion-04-bottle.webp", alt: "White 8 fl oz PURETÉ Brightening Body Lotion bottle with a gold cap", width: 1122, height: 1402 },
    ],
    description: "A daily body moisturizer for a hydrated, radiant look. PURETÉ Brightening Body Lotion helps skin look more even in tone and comes in an 8 fl oz bottle with a gold dispensing cap.",
    ingredients: null,
  },
];

export const featuredProducts = [products[4], products[1], products[6]].filter((p): p is Product => Boolean(p));
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const canPurchase = (product: Product | undefined): product is Product =>
  Boolean(
    product &&
    !product.comingSoon &&
    product.available &&
    product.price &&
    product.size &&
    product.description &&
    product.ingredients &&
    product.directions,
  );
// Prelaunch cart access is distinct from checkout eligibility.
export const canAddToBag = (product: Product | undefined): product is Product =>
  Boolean((product?.allowBag && product.price && product.size) || canPurchase(product));
export const searchProducts = (query: string) => {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((product) => terms.every((term) => product.name.toLocaleLowerCase().includes(term)));
};
export const PENDING = "Details forthcoming";

// Kit contents only. Items without a catalog page have no product link or price.
const kitItem = (slug: string, fallback: string, note = "") => {
  const product = getProduct(slug);
  return { slug: product?.slug, name: (product?.name ?? fallback) + note };
};
const gummies = kitItem("glutathione-gummies", "Glutathione Gummies");
const lotion = kitItem("body-lotion", "Body Lotion");
const booster = kitItem("radiance-booster-serum", "Radiance Booster Serum");
const sunscreen = kitItem("glow-sunscreen", "Glow Sunscreen");
const toner = kitItem("face-toner", "Face Toner");
const baobab = kitItem("baobab-body-oil", "Baobab Body Oil");
const tansy = kitItem("night-repair-facial-oil", "Night Repair Facial Oil", " (Blue Tansy)");

export const kits = [
  {
    slug: "glow-travel-vault",
    title: "Glow Travel Vault Kit",
    label: "Travel",
    items: [gummies, lotion, booster, sunscreen],
  },
  {
    slug: "lustra-8-step-brightening",
    title: "Lustra 8-Step Brightening Kit",
    label: "8-Step",
    items: [
      kitItem("exfoliating-peeling-oil", "Extra Exfoliating Peeling Oil"),
      kitItem("strong-dark-knuckle-serum", "Strong Dark Knuckle Serum"),
      gummies,
      lotion,
      kitItem("papaya-glutathione-brightening-foam-body-wash", "Papaya Glutathione Brightening Foam Body Wash"),
      booster,
      baobab,
      tansy,
    ],
  },
  {
    slug: "purete-night-glow",
    title: "PURETÉ Night Glow Kit",
    label: "Night",
    items: [toner, booster, kitItem("night-renewal-cream", "Night Renewal Cream"), tansy],
  },
  {
    slug: "bright-start-am",
    title: "Bright Start AM Kit",
    label: "Morning",
    items: [kitItem("radiant-day-cream", "Radiant Day Cream"), sunscreen, toner, baobab],
  },
];
