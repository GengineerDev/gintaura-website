import type { ContentBlock } from "@/features/content/types";

/**
 * Story and farm text. Each block is used wherever it is needed, so wording is
 * edited once, here. "draft" blocks stay hidden until GINTAURA approves them.
 */
export const pageBlocks = {
  about: {
    status: "published",
    heading: "Rooted in Nature. Inspired by Filipino Agriculture.",
    body: [
      "GINTAURA brings together agricultural heritage and modern commerce to make carefully sourced natural products more accessible to Filipino households.",
      "Our journey begins with malunggay and a family farming operation in San Pablo, Laguna.",
    ],
  },
  farmTeaser: {
    status: "published",
    heading: "Discover Where Our Journey Begins",
    body: [
      "GINTAURA is rooted in a family agricultural operation in San Pablo, Laguna.",
    ],
  },
  beginning: {
    status: "published",
    heading: "The Beginning",
    body: [
      "GINTAURA is a new Filipino brand with its roots in farming. It grew out of a family agricultural operation in San Pablo, Laguna.",
      "The aim is simple: to make quality, locally sourced natural products easier for Filipino households to find and buy.",
    ],
  },
  storyFarm: {
    status: "draft",
    heading: "The Farm",
    body: [
      "The family’s farm in San Pablo, Laguna has been operating for approximately seven years.",
    ],
  },
  name: {
    status: "published",
    heading: "The Birth of GINTAURA",
    body: [
      "The name joins two words. Ginto is Filipino for gold: value, and something precious. Aura speaks of essence, vitality, presence and positive energy.",
      "Our first products center on malunggay (Moringa oleifera). In time, we hope to bring other botanical and natural products under the same name.",
    ],
  },
  mission: {
    status: "draft",
    heading: "Our Mission",
    body: [
      "To make quality, locally sourced natural products more accessible to Filipino consumers by connecting responsible agricultural practices with reliable products, transparent information, and convenient purchasing experiences, while creating sustainable opportunities for local farmers and communities.",
    ],
  },
  vision: {
    status: "draft",
    heading: "Our Vision",
    body: [
      "To become a trusted Filipino natural-products brand recognized for quality, integrity, and accessibility, connecting local agricultural resources with households and markets across the Philippines and, eventually, beyond.",
    ],
  },
  farmIntroduction: {
    status: "published",
    heading: "A family farm in San Pablo, Laguna",
    body: [
      "Before GINTAURA was a brand, there was a farm. Our story starts with a family agricultural operation in San Pablo, Laguna.",
    ],
  },
  farmHistory: {
    status: "draft",
    heading: "Our agricultural history",
    body: ["The farm has been operating for approximately seven years."],
  },
  farmCultivation: {
    status: "published",
    heading: "Beginning with malunggay",
    body: [
      "Malunggay (Moringa oleifera) is a familiar sight in Filipino gardens and kitchens. It is also where GINTAURA begins: our first four products are all made with malunggay.",
    ],
  },
  /** Needs verified facts. Do not suggest the farm makes finished supplements. */
  farmProduction: {
    status: "draft",
    heading: "Production and processing",
    body: [],
  },
  farmPartnerships: {
    status: "draft",
    heading: "Growing together",
    body: [
      "As GINTAURA grows, we hope to create sustainable opportunities for local farmers and communities.",
    ],
  },
} satisfies Record<string, ContentBlock>;

export type PageBlockId = keyof typeof pageBlocks;

/** The four brand commitments, used on the homepage and Our Story. */
export const commitments = [
  { title: "Locally Rooted", text: "Inspired by Filipino agricultural resources." },
  {
    title: "Quality-Focused",
    text: "Committed to appropriate product and sourcing standards.",
  },
  {
    title: "Transparent Information",
    text: "Clear product descriptions and responsible communication.",
  },
  { title: "Accessible Ordering", text: "Simple ways to inquire and purchase." },
] as const;

export const orderSteps = [
  {
    title: "Choose Your Products",
    text: "Browse the available GINTAURA products.",
  },
  {
    title: "Place Your Order",
    text: "Order through gintaura.com or contact us through Facebook or Instagram.",
  },
  {
    title: "Receive Your Order",
    text: "Review confirmed shipping fees and delivery estimates.",
  },
] as const;
