import serum from "@/assets/serum.jpg";
import cream from "@/assets/cream.jpg";
import bodyWash from "@/assets/cleanser.jpg";
import body from "@/assets/body.jpg";
import peelingOil from "@/assets/peeling-oil.jpg";
import toner from "@/assets/toner.jpg";
import mist from "@/assets/mist.jpg";
import nightCream from "@/assets/night-cream.jpg";

export type Product = {
  slug: string;
  name: string;
  category: "face" | "body";
  tagline: string;
  image: string;
  // Real values to be supplied by the brand — never invented.
  size: string | null;
  price: string | null;
  description: string | null;
  ingredients: string | null;
  directions: string | null;
  /** Purchasable only once real price and details are confirmed. */
  available: boolean;
  comingSoon: boolean;
};

const pending = { size: null, price: null, description: null, ingredients: null, directions: null, available: false, comingSoon: true };

// The complete planned PURETÉ catalog (8 products). All are "coming soon"
// until the brand supplies prices, sizes, formulas and directions.
export const products: Product[] = [
  { slug: "exfoliating-peeling-oil", name: "Exfoliating Peeling Oil", category: "face", tagline: "Face care", image: peelingOil, ...pending },
  { slug: "dark-spot-correcting-hand-body-serum", name: "Dark Spot Correcting Hand & Body Serum", category: "body", tagline: "Hand & body care", image: serum, ...pending },
  { slug: "even-tone-complex-cream", name: "Even Tone Complex Cream", category: "face", tagline: "Face care", image: cream, ...pending },
  { slug: "brightening-body-wash", name: "Brightening Body Wash", category: "body", tagline: "Body care", image: bodyWash, ...pending },
  { slug: "radiance-body-lotion", name: "Radiance Body Lotion", category: "body", tagline: "Body care", image: body, ...pending },
  { slug: "balancing-facial-toner", name: "Balancing Facial Toner", category: "face", tagline: "Face care", image: toner, ...pending },
  { slug: "hydrating-radiance-facial-mist", name: "Hydrating Radiance Facial Mist", category: "face", tagline: "Face care", image: mist, ...pending },
  { slug: "renewal-night-cream", name: "Renewal Night Cream", category: "face", tagline: "Face care", image: nightCream, ...pending },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const canPurchase = (product: Product | undefined): product is Product =>
  Boolean(product && !product.comingSoon && product.available && product.price && product.size && product.description && product.ingredients && product.directions);
export const searchProducts = (query: string) => {
  const terms = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((product) => terms.every((term) => product.name.toLocaleLowerCase().includes(term)));
};
export const PENDING = "Details forthcoming";
