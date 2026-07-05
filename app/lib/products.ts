// app/lib/products.ts

import { Section } from "lucide-react";

export interface FragranceStory {
  opening: string;
  heart: string;
  base: string;
  summary: string;
}

export interface WhyChoose {
  title: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  size: string;
  tagline: string;
  badge?: "Sale" | "Bundle" | "Bestseller" | "New";
  images: string[];

  // Main intro paragraph
  description: string;

  // Fragrance story (opening → heart → base → summary)
  fragranceStory?: FragranceStory;

  // Why choose bullets
  whyChoose?: WhyChoose[];

  // Simple highlight bullets (used for tester + trio)
  highlights?: string[];

  // Perfect for occasions
  perfectFor?: string[];

  // How to use tips
  howToUse?: string[];

  // Closing tagline
  closingLine?: string;

  // Fragrance pyramid
  notes?: {
    top: string;
    heart: string;
    base: string;
  };

  scentFamily: "Fresh" | "Woody" | "Oriental" | "Bundle" | "Citrus";
  intensity: 1 | 2 | 3 | 4 | 5;
}

export const PRODUCTS: Product[] = [
  // ─────────────────────────────────────────────────────────
  // AQUA
  // ─────────────────────────────────────────────────────────
  {
    id: "1",
    name: "Aqua",
    slug: "aqua",
    price: 249,
    originalPrice: 799,
    size: "20 ML",
    tagline: "Cool. Crisp. Refreshing — an icy aquatic vibe for all day freshness.",
    badge: "Sale",
    images: [
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_9d46b6c3-2485-4d68-a23a-68546cf872e0.jpg?v=1775500525&width=1024",
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_7b05aa2f-542c-431a-94eb-470cf94b1525.jpg?v=1775500525&width=1024",
    ],
    description:
      "Cool, crisp, and refreshing. Aqua brings an icy aquatic vibe with uplifting freshness from the first spray. Light yet noticeable, it's perfect for hot weather, daytime use, and anyone who prefers a clean and smooth fragrance that feels fresh all day long.",
    highlights: [
      "Fresh, cool, and energetic with a modern aquatic vibe",
      "Long-lasting formula — stays with you through the day",
      "Perfect for hot weather, daytime use, and casual outings",
      "Compact 20ml bottle, ideal for daily carry",
    ],
    whyChoose: [
      {
        title: "91% Same Scent DNA – Authentic Experience",
        description:
          "Expertly recreated to match 91% of the original fragrance DNA, delivering true-to-designer vibes with impressive longevity and seamless transitions.",
      },
      {
        title: "30% High Oil Concentration",
        description:
          "Formulated with 30% perfume oil for smooth first spray, strong projection, rich sillage, and no harsh alcohol blast.",
      },
      {
        title: "Enhanced for Indian Weather",
        description:
          "Infused with pre-mix and advanced fixatives to withstand heat and humidity, ensuring stable performance throughout the day.",
      },
      {
        title: "2-Month Maturing Process",
        description:
          "Each bottle matures for a minimum of two months to enhance balance, richness, and overall scent stability.",
      },
    ],
    perfectFor: ["Office & daily wear", "Hot weather & summer days", "Casual outings", "Anyone who loves clean, fresh scents"],
    howToUse: ["Behind the ears", "Neck", "Wrists", "Lightly on apparel"],
    closingLine: "Aqua by Velour Perfume — Clean. Fresh. Effortlessly cool.",
    notes: {
      top: "Citrus, Sea breeze",
      heart: "Aquatic florals, Iris",
      base: "White musk, Cedarwood",
    },

    scentFamily: "Fresh",
    intensity: 2,
  },

  // ─────────────────────────────────────────────────────────
  // SAVAGE
  // ─────────────────────────────────────────────────────────
  {
    id: "2",
    name: "Savage",
    slug: "savage",
    price: 239,
    originalPrice: 499,
    size: "20 ML",
    tagline: "A fearless expression of strength, freshness, and modern masculinity.",
    badge: "Sale",
    images: [
      "https://velourperfume.com/cdn/shop/files/5E9DB9C9-C033-4DE8-AF9A-BCDEB2C47DB4.jpg?v=1775149664&width=1024",
      "https://velourperfume.com/cdn/shop/files/9068A47E-25D6-408D-9AE9-82DC720D02D6.jpg?v=1775149979&width=1024",
    ],
    description:
      "Savage is a fearless expression of strength, freshness, and modern masculinity. Powerful yet refined, it captures the spirit of the wild — controlled, confident, and undeniably magnetic.",
    fragranceStory: {
      opening:
        "Opens with a striking burst of crisp bergamot and fiery pepper, delivering an energetic and attention-grabbing first impression.",
      heart:
        "Aromatic herbs with warm, spicy undertones take center stage, adding depth and sophistication.",
      base:
        "Settles into deep woody and musky accords, creating a bold, smooth trail that lingers long after you've left the room.",
      summary:
        "The composition is perfectly balanced — fresh yet intense, smooth yet powerful.",
    },
    whyChoose: [
      {
        title: "91% Same Scent DNA – Authentic Experience",
        description:
          "Expertly recreated to match 91% of the original fragrance DNA, delivering true-to-designer vibes with impressive longevity and seamless transitions.",
      },
      {
        title: "30% High Oil Concentration",
        description:
          "Formulated with 30% perfume oil for smooth first spray, strong projection, rich sillage, and no harsh alcohol blast.",
      },
      {
        title: "Enhanced for Indian Weather",
        description:
          "Infused with pre-mix and advanced fixatives to withstand heat and humidity, ensuring stable performance and deeper base notes throughout the day.",
      },
      {
        title: "2-Month Maturing Process",
        description:
          "Each bottle matures for a minimum of two months to enhance balance, richness, and overall scent stability — giving you a premium fragrance experience.",
      },
    ],
    perfectFor: ["Office & daily wear", "Evening outings", "Date nights", "Special occasions"],
    howToUse: ["Behind the ears", "Neck", "Wrists", "Lightly on apparel"],
    closingLine:
      "Savage by Velour Perfume isn't just a fragrance — it's a statement. Bold. Refined. Unapologetically masculine.",
    notes: {
      top: "Bergamot, Black pepper",
      heart: "Aromatic herbs, Warm spices",
      base: "Deep woods, Musk",
    },
    scentFamily: "Woody",
    intensity: 4,
  },

  // ─────────────────────────────────────────────────────────
  // ZYRIS
  // ─────────────────────────────────────────────────────────
  {
    id: "3",
    name: "Zyris",
    slug: "zyris",
    price: 269,
    originalPrice: 599,
    size: "20 ML",
    tagline: "Bold freshness meets sensuality — confidence in a bottle.",
    badge: "Sale",
    images: [
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_c13347b5-84ac-44bb-a6c3-33fc88e510a3.jpg?v=1775212131&width=1024",
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_02f70b11-f0ff-4c63-8db3-7c58af88aee6.jpg?v=1775212276&width=1024",
    ],
    description:
      "Zyris is a bold expression of freshness and sensuality — a fragrance that captures attention from the very first spray and leaves a lasting impression wherever you go.",
    fragranceStory: {
      opening:
        "Opens with an energetic burst of zesty citrus, crisp apple, and refreshing marine notes, delivering a clean and vibrant start that feels instantly uplifting.",
      heart:
        "The heart unfolds into warm cardamom and rich cinnamon, adding a smooth, spicy charm that feels confident and magnetic.",
      base:
        "The base reveals deep musk and refined woody notes, creating a powerful yet smooth trail that lingers with sophistication.",
      summary:
        "A perfectly balanced scent that transitions effortlessly from day to night.",
    },
    whyChoose: [
      {
        title: "91% Same Scent DNA – True-to-Original Experience",
        description:
          "Expertly recreated fragrance DNA that mirrors the original scent profile while delivering impressive longevity and performance.",
      },
      {
        title: "30% Perfume Oil Concentration",
        description:
          "High oil concentration ensures strong projection, rich sillage, and smooth depth that lasts for hours.",
      },
      {
        title: "Enhanced for Indian Weather",
        description:
          "Specially pre-mixed with fixatives and strengthened base notes to perform exceptionally well in hot and humid conditions.",
      },
      {
        title: "2-Month Maturing Process",
        description:
          "Each bottle matures for two months to achieve perfect balance, enhanced richness, and a stable, refined finish.",
      },
    ],
    perfectFor: ["Daily office wear", "Evening outings", "Date nights", "Special occasions"],
    howToUse: ["Behind the ears", "Neck", "Wrists", "Lightly on apparel"],
    closingLine: "Zyris isn't just a fragrance — it's confidence in a bottle. Bold. Fresh. Magnetic.",
    notes: {
      top: "Zesty citrus, Crisp apple, Marine notes",
      heart: "Warm cardamom, Rich cinnamon",
      base: "Deep musk, Refined woods",
    },
    scentFamily: "Oriental",
    intensity: 3,
  },

  // ─────────────────────────────────────────────────────────
  // SUMMER TRIO PACK
  // ─────────────────────────────────────────────────────────
  {
    id: "4",
    name: "Summer Trio Pack",
    slug: "summer-trio",
    price: 619,
    originalPrice: 999,
    size: "Zyris + Savage + Aqua — 20 ML each",
    tagline: "Discover bold character and lasting freshness with the Velour Signature Collection.",
    badge: "Bundle",
    images: [
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_c13347b5-84ac-44bb-a6c3-33fc88e510a3.jpg?v=1775212131&width=1024",
      "https://velourperfume.com/cdn/shop/files/rn-image_picker_lib_temp_02f70b11-f0ff-4c63-8db3-7c58af88aee6.jpg?v=1775212276&width=1024",
    ],
    description:
      "Discover bold character and lasting freshness with the Velour Perfume Signature Collection. Crafted for everyday confidence and premium appeal, each fragrance is designed to make a strong impression without being overpowering.",
    highlights: [
      "Zyris — A vibrant, energetic fragrance with juicy freshness, smooth aromatic heart, and warm musky base. Perfect for daily wear and summer days.",
      "Savage — Strong, clean, and masculine. Sharp citrus burst with spicy undertones and a woody base that lasts for hours. Bold yet versatile.",
      "Aqua — Cool, crisp, and refreshing. Icy aquatic vibe with uplifting freshness. Light yet noticeable, perfect for hot weather and daytime use.",
    ],
    whyChoose: [
      {
        title: "Long-lasting performance",
        description: "Premium oil concentration ensures your fragrance stays with you all day.",
      },
      {
        title: "Premium-inspired fragrances",
        description: "91% same scent DNA as designer originals at a fraction of the cost.",
      },
      {
        title: "Compact and travel-friendly bottles",
        description: "Three 20ml bottles — easy to carry, perfect for any occasion.",
      },
      {
        title: "Affordable luxury",
        description: "Get three full-size fragrances for less than the price of one designer bottle.",
      },
    ],
    closingLine: "Velour Perfume — Smell Premium. Feel Confident.",
    scentFamily: "Bundle",
    intensity: 3,
  },

  // ─────────────────────────────────────────────────────────
  // 3ML TESTER PACK
  // ─────────────────────────────────────────────────────────
  {
    id: "5",
    name: "3ml Tester Pack",
    slug: "tester-pack",
    price: 149,
    size: "3 ML each — Aqua, Savage & Zyris",
    tagline: "First Try Then Buy — find the fragrance that matches your personality.",
    images: [
      "https://velourperfume.com/cdn/shop/files/IMG-20260522-WA0009.jpg?v=1779446672&width=1024",
      "https://velourperfume.com/cdn/shop/files/IMG-20260522-WA0010.jpg?v=1779446672&width=1024",
      "https://velourperfume.com/cdn/shop/files/IMG-20260522-WA0007.jpg?v=1779446671&width=1024",
      "https://velourperfume.com/cdn/shop/files/IMG-20260522-WA0008.jpg?v=1779446672&width=1024",
      "https://velourperfume.com/cdn/shop/files/IMG-20260522-WA0006.jpg?v=1779446671&width=1024",
    ],
    description:
      "Discover your signature scent with the Velour Perfume 3ml Tester Pack. This premium trial collection includes three of our best-selling fragrances: Aqua, Savage, and Zyris. Perfect for testing different moods and styles before purchasing a full-size bottle.",
    highlights: [
      "Aqua – Fresh, cool, and energetic with a modern aquatic vibe",
      "Savage – Bold, powerful, and masculine with a smooth spicy freshness",
      "Zyris – Sweet, sensual, and long-lasting with an irresistible charm",
    ],
    scentFamily: "Bundle",
    intensity: 2,
    whyChoose: [
      {
        title: "Try Before You Commit",
        description:
          "Sample all three signature fragrances before investing in a full bottle. Find your perfect match risk-free.",
      },
      {
        title: "Compact & Travel-Friendly",
        description:
          "Each 3ml vial is perfectly sized for your bag, gym kit, or travel pouch.",
      },
      {
        title: "Perfect Gift",
        description:
          "A thoughtful and affordable gift for fragrance lovers — let them discover their signature scent.",
      },
    ],
    closingLine:
      "Whether you're exploring new fragrances or gifting someone special, this combo lets you experience luxury without commitment.",
  },
  

];

export function getProductBySlug(slug: string): Product | undefined {
  if (!/^[a-z0-9-]{1,60}$/.test(slug)) return undefined;
  return PRODUCTS.find((p) => p.slug === slug);
}

export function discountPercent(product: Product): number | null {
  if (!product.originalPrice) return null;
  return Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );
}

export function getRelated(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.slug !== slug).slice(0, 3);
}