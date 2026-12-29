import brightStartKitPhoto from "@/assets/kits/bright-start-am-grouped.png.asset.json";
import nightGlowKitPhoto from "@/assets/kits/purete-night-glow.png.asset.json";
import travelVaultKitPhoto from "@/assets/kits/glow-travel-vault.png.asset.json";
import eightStepKitPhoto from "@/assets/kits/purete-eight-step.png.asset.json";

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
  searchDescription: string;
  ingredients: string | null;
  ingredientsLabel?: string;
  directions: string | null;
  disclaimer?: string;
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
    searchDescription:
      "Body peeling oil with salicylic acid and a botanical blend. 8 fl oz. Read the directions, aftercare and who it is not suitable for before you buy.",
    price: "$78.99",
    allowBag: true,
    name: "Extra Exfoliating Peeling Oil",
    category: "body",
    tagline: "",
    image: "/products/purete-extra-exfoliating-peeling-oil-01-bottle-champagne.webp",
    images: [
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-01-bottle-champagne.webp",
        alt: "Extra Exfoliating Peeling Oil bottle with PURET\u00c9 label in a champagne-toned bathroom",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-02-lifestyle-champagne.webp",
        alt: "Woman holding Extra Exfoliating Peeling Oil in a warm champagne-toned bathroom",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-extra-exfoliating-peeling-oil-03-texture-champagne.webp",
        alt: "Extra Exfoliating Peeling Oil and its golden texture on champagne stone",
        width: 1122,
        height: 1402,
      },
    ],
    size: "8 fl oz / 236 mL",
    description:
      "An extra-exfoliating peeling oil for the body, formulated with salicylic acid and a botanical blend. Use only as directed on the product label; peeling results are not guaranteed.",
    ingredientsLabel: "Full ingredient list",
    ingredients:
      "Propylene Glycol, PEG-400, Salicylic Acid, Glycerin, Betaine, Serine, Taurine, Sodium Hyaluronate, 1,2-Hexanediol, Hydroxyacetophenone, Butylene Glycol, Centella Asiatica Extract, Polygonum Cuspidatum Root Extract, Scutellaria Baicalensis Root Extract, Camellia Sinensis Leaf Extract, Glycyrrhiza Glabra (Licorice) Root Extract, Chamomilla Recutita (Matricaria) Flower Extract, Rosmarinus Officinalis (Rosemary) Leaf Extract, PEG-40 Hydrogenated Castor Oil, Parfum, CI 19140.",
    directions:
      "Apply the peeling oil evenly to the skin. Wait 15 minutes, then rinse with water.\n\nThe label specifies three applications daily (morning, noon and evening) for three consecutive days.\n\nAftercare: Do not scrub the treated area; let skin peel naturally. Allow 5–7 days for peeling; results are not guaranteed. Avoid sunlight during use, peeling and for one week after. Follow with a cream or lotion.",
    disclaimer:
      "Not for sensitive skin, or use on the face, neck, armpits, breasts or bikini area. Not for use during pregnancy or by children. Store in a cool, dry place away from direct sunlight. Consult a dermatologist before use.",
  },
  {
    ...pending,
    slug: "night-repair-facial-oil",
    searchDescription: "PURETÉ Night Repair Facial Oil with blue tansy and retinol, for your evening ritual. 4 fl oz.",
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
    description:
      "Rejuvenate and restore your skin while you sleep with our Night Repair Facial Oil infused with Blue Tansy. This luxurious oil is designed to nourish and replenish your skin overnight, leaving you with a refreshed, revitalized-looking complexion in the morning.\n\nOur Night Repair Facial Oil features Blue Tansy, a precious botanical ingredient known for its soothing and calming properties, to help calm the look of redness. Combined with a blend of carefully selected oils, this lightweight formula delivers moisture to your skin.\n\nIndulge in the silky texture of our facial oil as it effortlessly glides onto your skin, absorbing quickly without leaving a greasy residue. The soothing aroma of Blue Tansy provides a calming effect, helping you unwind in the evening.\n\nWake up to a complexion that feels hydrated, plump and revitalized, with fine lines and wrinkles appearing softer.\n\nMake our Night Repair Facial Oil with Blue Tansy an essential part of your nighttime skincare ritual, and wake up to a radiant, refreshed-looking complexion.",
    ingredients:
      "Carthamus Tinctorius (Safflower) Seed Oil, Tocopheryl Acetate (Vitamin E) Oil, Tanacetum Annuum (Blue Tansy) Leaf Oil, Simmondsia Chinensis (Jojoba) Seed Oil, Retinyl Palmitate, FD&C Blue No. 1 (CI 42090), D&C Violet No. 2 (CI 60725)",
    directions: "Apply a couple of drops to your hands and smooth onto cleansed face and neck.",
  },
  {
    ...pending,
    slug: "baobab-body-oil",
    searchDescription:
      "PURETÉ Baobab Body Oil with vitamin E and hyaluronic acid, for soft, glowing-looking skin. 4 fl oz.",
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
    description:
      "The ultimate hydration and nourishment with our Baobab, Vitamin E and Hyaluronic Acid Body Oil. This luxurious oil is designed to quench your skin’s thirst, leaving it silky smooth, radiant and refreshed.\n\nOur body oil combines Baobab oil, rich in essential fatty acids and antioxidants, with Vitamin E and Hyaluronic Acid for intense hydration. Vitamin E helps skin look brighter and more even in tone, while Hyaluronic Acid moisturizes for a plumper, firmer look.\n\nIndulge in the lightweight, fast-absorbing texture of our body oil as it effortlessly glides onto your skin, enveloping it in a nourishing embrace and leaving it feeling supple and smooth.\n\nInfused with the invigorating scent of citrus, our body oil provides a refreshing sensory experience. Massage the oil into your skin and indulge in a moment of self-care and relaxation.\n\nElevate your self-care ritual with our Baobab, Vitamin E and Hyaluronic Acid Body Oil, and enjoy velvety-smooth, radiant-looking skin.",
    ingredients:
      "Vitamin E, Safflower Oil, Cottonseed Oil, Baobab Oil, Almond Oil, Olive Oil, Jojoba Oil, Sunflower Seed Oil, Coconut Oil, Avocado Oil, Hyaluronic Acid, Parfum",
    directions:
      "Apply a generous amount to the palm of your hand. Gently massage into the skin; it might initially feel oily but will quickly absorb. Apply as needed.",
  },
  {
    ...pending,
    slug: "strong-dark-knuckle-serum",
    searchDescription: "PURETÉ Strong Dark Knuckle Serum, targeted body care for the look of darker knuckles. 4 fl oz.",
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
    description:
      "Discover brighter, more even-looking skin with our Strong Dark Knuckle Serum. This serum is formulated for darkened knuckles, bringing a renewed radiance to your hands.\n\nWith regular use, it helps dark spots and discoloration on the knuckles appear less visible and skin tone look more even, for younger-looking hands.\n\nThe Strong Dark Knuckle Serum absorbs quickly into the skin, leaving no greasy residue. Its lightweight, non-greasy texture makes it ideal for daily use.\n\nExperience the confidence that comes with luminous, revitalized-looking knuckles.",
    ingredients: "Silicone Gel, Polydimethylsiloxane",
    directions:
      "Apply an appropriate amount of drops to the palm. Apply to desired areas. Massage in a circular motion until absorbed. Use daily for best results.",
  },
  {
    ...pending,
    slug: "blue-nila-face-scrub",
    searchDescription:
      "Exfoliating face scrub with blue nila powder, vitamin E and glutathione. Polishes away dullness for smoother, brighter-looking skin. 250 g.",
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
    description:
      "Experience radiant skin with Pureté’s Blue Nila Face Scrub — a luxurious exfoliating treatment infused with ancient Blue Nila, antioxidant-rich Vitamin E, and powerful Glutathione. Designed to refine skin texture, help dark spots appear less visible, and restore brightness, this scrub delivers both gentle exfoliation and deep nourishment. The velvety texture polishes away dullness, leaving your skin visibly smoother, clearer, and glowing with every use.",
    ingredientsLabel: "Key ingredients",
    ingredients:
      "Blue Nila Powder – Soothes skin, brightens dullness, and gently purifies pores.\n\nVitamin E – A potent antioxidant that supports moisture retention.\n\nGlutathione – Helps hyperpigmentation and dark spots appear less visible, promoting a more even-looking tone.\n\nFine Apricot Seed Powder – Gently exfoliates dead skin cells for a smoother texture.\n\nAloe Vera Extract – Hydrates and soothes the skin during exfoliation.\n\nJojoba Oil – Softens and conditions the skin, restoring suppleness post-scrub.\n\nGlycerin – Helps lock in moisture and supports a healthy skin barrier.",
    directions:
      "Cleanse face with lukewarm water.\n\nApply a small amount of scrub to damp skin.\n\nGently massage in circular motions for 1–2 minutes, avoiding the eye area.\n\nRinse thoroughly with warm water.\n\nPat dry and follow with a toner or moisturizer.\n\nUse 2–3 times per week for best results.",
    disclaimer:
      "For external use only.\n\nPerform a patch test before first use to check for allergic reactions.\n\nAvoid direct contact with eyes. If contact occurs, rinse thoroughly.\n\nIf irritation or redness occurs, discontinue use.\n\nNot recommended for use on broken or irritated skin.\n\nStore in a cool, dry place, away from direct sunlight.\n\nKeep out of reach of children.",
  },
  {
    ...pending,
    slug: "radiant-day-cream",
    searchDescription:
      "Lightweight day moisturizer with glutathione, vitamin C and niacinamide. Hydrates and helps dull, uneven-looking skin appear brighter. Non-greasy.",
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
    description:
      "A lightweight, glow-enhancing moisturizer with glutathione, vitamin C and licorice root. It hydrates while helping dull, uneven-looking skin appear brighter and more even, with a luminous, non-greasy finish.",
    ingredientsLabel: "Key ingredients",
    ingredients:
      "Glutathione; Vitamin C (Sodium Ascorbyl Phosphate); Niacinamide; Licorice Root Extract; Squalane; Hyaluronic Acid.",
    directions:
      "Apply a dime-sized amount to clean skin after serum or toner every morning. Follow with sunscreen for best results.",
    disclaimer:
      "For external use only. Avoid contact with eyes. Perform a patch test before full use. Discontinue use if irritation occurs. Store in a cool, dry place.",
  },
  {
    ...pending,
    slug: "night-renewal-cream",
    searchDescription:
      "Rich night cream with glutathione, niacinamide and peptides. Replenishes moisture and helps dark marks and uneven tone appear less visible.",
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
    description:
      "A rich, velvety night cream with glutathione, niacinamide and peptides. It supports your skin’s natural overnight repair cycle, replenishes moisture and helps dark marks and uneven tone appear less visible for a smoother, brighter-looking glow by morning.",
    ingredientsLabel: "Key ingredients",
    ingredients:
      "Glutathione; Niacinamide (Vitamin B3); Peptides; Licorice Root Extract; Hyaluronic Acid; Shea Butter.",
    directions:
      "Use 3–5 nights per week as part of your evening ritual. Cleanse and tone, then apply your PURETÉ Booster Serum or Toner first. Apply a dime-sized amount evenly across the face and neck. Gently massage in upward strokes until fully absorbed. Do not rinse.",
    disclaimer:
      "For external use only. Avoid direct contact with eyes. Perform a patch test before full use. Discontinue use if irritation occurs. Not intended to treat or cure medical conditions. Keep out of reach of children. Results may vary by individual skin type and usage consistency. Store in a cool, dry place away from direct sunlight.",
  },
  {
    ...pending,
    slug: "glutathione-gummies",
    searchDescription:
      "Glutathione gummies with S-Acetyl L-Glutathione, collagen, biotin, zinc and vitamins C and E. A daily dietary supplement, 60 gummies.",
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
    description:
      "A daily dietary supplement with S-Acetyl L-Glutathione, collagen, biotin, vitamin B12, zinc and vitamins C and E. Designed to complement your beauty ritual, it supports a radiant, even-looking complexion, firmer-looking skin, hydrated-looking texture, and healthy-looking hair and nails.",
    ingredientsLabel: "Selected ingredients",
    ingredients:
      "S-Acetyl L-Glutathione, Collagen, Biotin, Vitamin B12, Zinc, Vitamin C and Vitamin E, among other ingredients.",
    disclaimer:
      "This product is not intended to diagnose, treat, cure or prevent any disease. Always consult your healthcare provider before starting any new dietary supplement, especially if you are pregnant, nursing or taking medication. Results may vary.",
  },
  {
    ...pending,
    slug: "papaya-glutathione-brightening-foam-body-wash",
    searchDescription:
      "Foaming papaya body wash with papaya enzymes and glutathione. Gently exfoliates dull skin for a smooth, radiant finish. Non-drying, for daily use.",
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
    description:
      "Reveal your skin’s natural glow with Pureté Papaya Glutathione Brightening Foam — a luxurious, rich foaming body wash infused with papaya enzymes and glutathione. This brightening formula helps exfoliate dull skin, deeply cleanse pores, and even out the look of skin tone for a smooth, radiant finish. Perfect for anyone seeking a glow-up in the shower.\n\nGentle enough for daily use.\nSmells like tropical fruit and sunshine.",
    ingredientsLabel: "Benefits",
    ingredients:
      "Brightens and evens the look of skin tone\n\nHelps dark spots and discoloration appear less visible\n\nGently exfoliates with fruit enzymes\n\nNourishes and hydrates for soft, glowing skin\n\nNon-drying formula, perfect for daily use",
    disclaimer:
      "For external use only. Avoid contact with eyes. If irritation occurs, discontinue use. Always do a patch test before first full use.",
  },
  {
    ...pending,
    slug: "face-toner",
    searchDescription:
      "Gentle glutathione toner with alpha arbutin, niacinamide and licorice root. Helps dark spots appear less visible and refreshes skin without stripping.",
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
        height: 1402,
      },
      {
        src: "/products/purete-face-toner-02-application.webp",
        alt: "Woman applying toner to her cheek with a cotton pad",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-face-toner-03-detail.webp",
        alt: "Toner dripping onto a cotton pad",
        width: 1122,
        height: 1402,
      },
    ],
    size: "6.76 fl oz / 200 mL",
    description:
      "A lightweight, gentle face toner with glutathione and a botanical brightening complex. It helps dark spots and discoloration appear less visible, refines the look of pores and texture, restores balance after cleansing and leaves dull, tired-looking skin fresh, hydrated and radiant without stripping.",
    ingredientsLabel: "Key ingredients",
    ingredients:
      "Glutathione; Licorice Root Extract; Alpha Arbutin; Aloe Vera Juice; Witch Hazel Extract; Niacinamide (Vitamin B3).",
    directions:
      "After cleansing, apply toner to a cotton pad or your palm. Gently sweep across the face and neck. Let absorb before applying serum or moisturizer. Use morning and night for best results. Always follow with SPF during the day.\n\nShelf life: 12 months after opening.",
    disclaimer:
      "For external use only. Avoid contact with eyes. Patch test prior to full use if you have sensitive skin. If irritation occurs, discontinue use and consult a physician. This product contains brightening ingredients; always use sunscreen during the day. Keep out of reach of children.",
  },
  {
    ...pending,
    slug: "glow-sunscreen",
    searchDescription:
      "SPF 50 broad-spectrum sunscreen with no white cast, invisible on all skin tones. Glowy, non-greasy finish that wears well under makeup.",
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
        height: 1402,
      },
      {
        src: "/products/purete-glow-sunscreen-02-application.webp",
        alt: "Woman applying PURETÉ Glow Sunscreen to her cheek",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-glow-sunscreen-03-texture.webp",
        alt: "Glow Sunscreen beside a swipe of cream on stone",
        width: 1122,
        height: 1402,
      },
    ],
    size: "3 fl oz / 90 mL",
    description:
      "Protect. Glow.\n\nPureté Glow Sunscreen is your daily defense against sun damage and dull, uneven skin. This SPF 50 formula helps dark spots appear less visible, evens the look of skin tone, and leaves a soft, luminous glow — all without a greasy or chalky finish.\n\nEnriched with brightening botanicals and mineral sun blockers, it acts as a glow-boosting shield. Perfect for all skin tones seeking a smooth and protected complexion.",
    ingredientsLabel: "Key benefits",
    ingredients:
      "SPF 50 Broad-Spectrum sun protection\n\nBrightening ingredients\n\nHydrates + Evens Skin Tone\n\nGlowy finish (no shimmer, no grease)\n\nNo white cast – invisible on all skin tones\n\nPerfect under makeup or alone",
  },
  {
    ...pending,
    slug: "radiance-booster-serum",
    searchDescription:
      "Face and body serum with kojic acid and glutathione. Helps dark spots and post-acne marks appear less visible. Lightweight and fast-absorbing.",
    name: "Radiance Booster Serum",
    category: "face",
    price: "$55.00",
    size: "100 mL",
    allowBag: true,
    tagline: "Intensive Brightening Complex",
    image: "/products/purete-radiance-booster-serum-01-bottle.webp",
    images: [
      {
        src: "/products/purete-radiance-booster-serum-01-bottle.webp",
        alt: "PURETÉ Radiance Booster Serum in a white 4 fl oz bottle with a gold pump",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-radiance-booster-serum-02-texture.webp",
        alt: "Radiance Booster Serum beside clear serum drops on stone",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-radiance-booster-serum-03-application.webp",
        alt: "Woman dispensing Radiance Booster Serum into her palm",
        width: 1122,
        height: 1402,
      },
    ],
    description:
      "A lightweight, fast-absorbing serum for the face and body, formulated with kojic acid and glutathione. It helps stubborn dark spots, post-acne marks and uneven-looking discoloration appear less visible, leaving skin glowing and refreshed. Suitable for areas including the face, neck, elbows, knees, underarms, bikini line and inner thighs.",
    ingredientsLabel: "Selected ingredients",
    ingredients:
      "Bilberry extract, reduced glutathione, tranexamic acid, bakuchiol, ascorbic acid, glycerin, niacinamide, kojic acid, Centella asiatica, mulberry root extract, hyaluronic acid and alpha arbutin. Contains fragrance.",
    directions:
      "Patch test before first use. After cleansing, apply to areas of uneven tone on the face or body. Follow with moisturizer and use sunscreen in the morning.",
  },
  {
    ...pending,
    slug: "body-lotion",
    searchDescription:
      "Brightening body lotion for daily use. Hydrates and helps skin look more even in tone, for a radiant finish. 8 fl oz.",
    name: "Brightening Body Lotion",
    category: "body",
    price: "$110.00",
    size: "8 fl oz / 236 mL",
    allowBag: true,
    tagline: "Hydrate • Brighten • Glow",
    image: "/products/purete-body-lotion-01-vanity.webp",
    images: [
      {
        src: "/products/purete-body-lotion-01-vanity.webp",
        alt: "PURETÉ Brightening Body Lotion on a marble vanity beside white flowers",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-body-lotion-02-texture.webp",
        alt: "Brightening Body Lotion beside a swipe of lotion on stone",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-body-lotion-03-application.webp",
        alt: "Woman applying Brightening Body Lotion to her upper arm",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-body-lotion-04-bottle.webp",
        alt: "White 8 fl oz PURETÉ Brightening Body Lotion bottle with a gold cap",
        width: 1122,
        height: 1402,
      },
    ],
    description:
      "A daily body moisturizer for a hydrated, radiant look. PURETÉ Brightening Body Lotion helps skin look more even in tone and comes in an 8 fl oz bottle with a gold dispensing cap.",
    ingredients: null,
  },
  {
    ...pending,
    slug: "even-tone-underarm-body-cream",
    searchDescription:
      "Underarm brightening cream with niacinamide, collagen and vitamin C. Helps uneven skin tone look more even on underarms, elbows and knees.",
    name: "Even Tone Underarm & Body Cream",
    category: "body",
    tagline: "Niacinamide + Collagen",
    size: "3.4 fl oz / 100 mL",
    price: "$39.99",
    allowBag: true,
    image: "/products/purete-even-tone-01-tube.webp",
    images: [
      {
        src: "/products/purete-even-tone-01-tube.webp",
        alt: "PURETÉ Even Tone Underarm & Body Cream in a white 100 mL tube with a forest-green label and gold cap",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-even-tone-02-application.webp",
        alt: "A woman gently massaging PURETÉ Even Tone cream onto her elbow",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-even-tone-03-texture.webp",
        alt: "A swipe of white cream beside the PURETÉ Even Tone tube on pale stone",
        width: 1122,
        height: 1402,
      },
    ],
    description:
      "Discover targeted body care for a smoother, more even-looking glow. Enriched with niacinamide, collagen, vitamin C and shea tree extract, PURETÉ Even Tone Underarm & Body Cream helps improve the appearance of uneven skin tone while providing nourishing moisture.\n\nDesigned for underarms, elbows and knees, this cream leaves skin feeling soft, conditioned and visibly refreshed.",
    ingredientsLabel: "Key ingredients",
    ingredients: "Niacinamide, collagen, vitamin C, glabridin and shea tree extract.",
    directions: "Apply to clean, dry skin on the targeted areas. Gently massage until fully absorbed.",
    disclaimer:
      "For external use only. Perform a patch test before first use. Avoid contact with eyes. Discontinue use if irritation occurs. Store in a cool, dry place away from direct sunlight and out of reach of children.",
  },
  {
    ...pending,
    slug: "turmeric-kojic-acid-cleansing-pads",
    searchDescription:
      "Turmeric kojic acid pads: 50 textured facial cleansing pads pre-soaked with turmeric extract and kojic acid. No cotton rounds needed.",
    name: "Turmeric & Kojic Acid Cleansing Pads",
    category: "face",
    tagline: "Pre-soaked facial cleansing pads",
    price: "$29.99",
    size: "50 pads",
    allowBag: true,
    image: "/products/purete-turmeric-pads-01-jar.webp",
    images: [
      {
        src: "/products/purete-turmeric-pads-01-jar.webp",
        alt: "PURETÉ Turmeric & Kojic Acid Cleansing Pads, 50-pad jar",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-turmeric-pads-02-texture.webp",
        alt: "A textured golden pad lifted from the open jar",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-turmeric-pads-03-vanity.webp",
        alt: "A woman holding the jar and using a pad on her cheek in daylight",
        width: 1122,
        height: 1402,
      },
      {
        src: "/products/purete-turmeric-pads-04-application.webp",
        alt: "A woman in a linen shirt demonstrating the cleansing pad",
        width: 1122,
        height: 1402,
      },
    ],
    description:
      "Each jar holds 50 textured facial pads pre-soaked in a cleansing formula with turmeric extract and kojic acid. No separate cotton rounds needed.",
    ingredientsLabel: "Selected ingredients",
    ingredients: "Turmeric extract and kojic acid.",
  },
  {
    ...pending,
    slug: "purete-botanical-elixir",
    searchDescription:
      "PURETÉ Botanical Elixir body oil with coconut oil, babchi, barberry root bark and black seed. 4 fl oz (118 mL).",
    name: "PURETÉ Botanical Elixir",
    category: "body",
    tagline: "Four botanicals in one body oil",
    price: "$99.99",
    size: "4 fl oz (118 mL)",
    allowBag: true,
    available: true,
    comingSoon: false,
    image: "/purete-elixir.png",
    images: [
      {
        src: "/purete-elixir.png",
        alt: "PURETÉ Botanical Elixir in a frosted glass dropper bottle",
        width: 1536,
        height: 1024,
      },
    ],
    description:
      "Four botanicals in one body oil. Discover a blend of coconut oil, babchi, barberry root bark and black seed.",
    ingredientsLabel: "Botanical blend",
    ingredients: "Coconut oil, babchi, barberry root bark and black seed.",
  },
];

export const featuredProducts = [products[4], products[1], products[6]].filter((p): p is Product => Boolean(p));
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
// Homepage merchandising order; reuse catalog records without reordering other collections.
export const homepageProducts = [
  "exfoliating-peeling-oil",
  "papaya-glutathione-brightening-foam-body-wash",
  "strong-dark-knuckle-serum",
  "body-lotion",
  "radiance-booster-serum",
  "glow-sunscreen",
  "face-toner",
  "glutathione-gummies",
  "radiant-day-cream",
  "night-renewal-cream",
  "baobab-body-oil",
  "night-repair-facial-oil",
  "blue-nila-face-scrub",
  "even-tone-underarm-body-cream",
  "turmeric-kojic-acid-cleansing-pads",
  "purete-botanical-elixir",
]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p));
// Dotted homepage photo: resolved by stable slugs so catalog moves cannot change these three.
export const shoppablePhotoProducts = [
  "papaya-glutathione-brightening-foam-body-wash",
  "face-toner",
  "turmeric-kojic-acid-cleansing-pads",
]
  .map(getProduct)
  .filter((p): p is Product => Boolean(p));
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

// Kit contents only; each item carries its shared catalog record so kit views never restate product facts.
const kitItem = (slug: string, fallback: string, note = "") => {
  const product = getProduct(slug);
  return { slug: product?.slug, name: (product?.name ?? fallback) + note, product };
};
const gummies = kitItem("glutathione-gummies", "Glutathione Gummies");
const lotion = kitItem("body-lotion", "Body Lotion");
const booster = kitItem("radiance-booster-serum", "Radiance Booster Serum");
const sunscreen = kitItem("glow-sunscreen", "Glow Sunscreen");
const toner = kitItem("face-toner", "Face Toner");
const baobab = kitItem("baobab-body-oil", "Baobab Body Oil");
const tansy = kitItem("night-repair-facial-oil", "Night Repair Facial Oil", " (Blue Tansy)");

export type Kit = {
  slug: string;
  title: string;
  label: string;
  /** Owner-supplied kit price; the store listing must match it before the kit can be bought. */
  price: string;
  /** Owner-supplied photograph for the kit itself; absent until one is approved. */
  image?: ProductImage;
  items: { slug: string | undefined; name: string; product: Product | undefined }[];
};

export const kits: Kit[] = [
  {
    slug: "bright-start-am",
    title: "Bright Start AM Kit",
    label: "Morning",
    price: "$169.99",
    image: {
      src: brightStartKitPhoto.url,
      alt: "Radiant Day Cream, Glow Sunscreen SPF 50, Glutathione Face Toner and Baobab Body Oil photographed together",
      width: 1254,
      height: 1254,
    },
    items: [kitItem("radiant-day-cream", "Radiant Day Cream"), sunscreen, toner, baobab],
  },
  {
    slug: "purete-night-glow",
    title: "PURETÉ Night Glow Kit",
    label: "Night",
    price: "$179.99",
    image: {
      src: nightGlowKitPhoto.url,
      alt: "Glutathione Face Toner, Radiance Booster Serum, Night Renewal Cream and Night Repair Facial Oil grouped on a warmly lit stone counter",
      width: 1254,
      height: 1254,
    },
    items: [toner, booster, kitItem("night-renewal-cream", "Night Renewal Cream"), tansy],
  },
  {
    slug: "purete-8-step-brightening",
    title: "PURETÉ 8-Step Brightening Kit",
    label: "8-Step",
    price: "$429.99",
    image: {
      src: eightStepKitPhoto.url,
      alt: "The eight PURETÉ Brightening Kit products grouped on sunlit stone steps",
      width: 1254,
      height: 1254,
    },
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
    slug: "glow-travel-vault",
    title: "Glow Travel Vault Kit",
    label: "Travel",
    price: "$239.99",
    image: {
      src: travelVaultKitPhoto.url,
      alt: "Brightening Body Lotion, Glutathione Gummies, Radiance Booster Serum and Glow Sunscreen SPF 50 grouped on a sunlit stone counter",
      width: 1254,
      height: 1254,
    },
    items: [gummies, lotion, booster, sunscreen],
  },
];
