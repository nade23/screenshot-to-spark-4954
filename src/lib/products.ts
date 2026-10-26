import serum from "@/assets/serum.jpg";
import cream from "@/assets/cream.jpg";
import cleanser from "@/assets/cleanser.jpg";
import body from "@/assets/body.jpg";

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
  available: boolean;
};

export const products: Product[] = [
  { slug: "hydrating-serum", name: "Hydrating Serum", category: "face", tagline: "For hydrated, radiant-looking skin", image: serum, size: null, price: null, description: null, ingredients: null, directions: null, available: true },
  { slug: "radiance-cream", name: "Radiance Cream", category: "face", tagline: "A soft, luminous finish", image: cream, size: null, price: null, description: null, ingredients: null, directions: null, available: true },
  { slug: "gentle-cleanser", name: "Gentle Cleanser", category: "face", tagline: "A considered first step", image: cleanser, size: null, price: null, description: null, ingredients: null, directions: null, available: true },
  { slug: "body-lotion", name: "Body Lotion", category: "body", tagline: "Softness, from shoulder to toe", image: body, size: null, price: null, description: null, ingredients: null, directions: null, available: true },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const PENDING = "Details forthcoming";
