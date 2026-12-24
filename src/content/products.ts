import type { Product } from "@/features/catalog/types";

/**
 * The product catalog. Leave a field out (or null) until it is confirmed.
 * Publishing steps are in docs/LAUNCH_CHECKLIST.md.
 */
export const products: readonly Product[] = [
  {
    id: "malunggay-capsules",
    slug: "malunggay-capsules",
    name: "GINTAURA Malunggay Capsules",
    category: "Malunggay",
    shortDescription: "Malunggay (Moringa oleifera) in capsule form.",
    publicationStatus: "comingSoon",
    availability: null,
    variants: [],
  },
  {
    id: "malunggay-powder",
    slug: "malunggay-powder",
    name: "GINTAURA Malunggay Powder",
    category: "Malunggay",
    shortDescription: "Malunggay (Moringa oleifera) in powder form.",
    publicationStatus: "comingSoon",
    availability: null,
    variants: [],
  },
  {
    id: "malunggay-flakes",
    slug: "malunggay-flakes",
    name: "GINTAURA Malunggay Flakes",
    category: "Malunggay",
    shortDescription: "Malunggay (Moringa oleifera) in flake form.",
    publicationStatus: "comingSoon",
    availability: null,
    variants: [],
  },
  {
    id: "malunggay-tea",
    slug: "malunggay-tea",
    name: "GINTAURA Malunggay Tea",
    category: "Malunggay",
    shortDescription: "Malunggay (Moringa oleifera) for brewing as tea.",
    publicationStatus: "comingSoon",
    availability: null,
    variants: [],
  },
];
