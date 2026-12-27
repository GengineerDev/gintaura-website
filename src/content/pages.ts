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
      "GINTAURA is a new Philippine brand built around malunggay, known internationally as moringa. Our journey begins at our family’s farm in San Pablo, Laguna.",
      "Our aim is to present Philippine malunggay clearly and honestly, to customers at home and to buyers abroad.",
    ],
  },
  farmTeaser: {
    status: "published",
    heading: "Malunggay from San Pablo, Philippines",
    body: [
      "Our malunggay story begins at the Pedeglorio family farm in San Pablo City, Laguna, south of Manila.",
    ],
  },
  beginning: {
    status: "published",
    heading: "The Beginning",
    body: [
      "GINTAURA is a new Philippine brand built around malunggay, a tree found in gardens and kitchens across the country. It grew out of the Pedeglorio family farm in San Pablo, Laguna.",
      "We started with a simple aim: to present Philippine malunggay clearly and honestly, to customers at home and to buyers abroad.",
    ],
  },
  approach: {
    status: "published",
    heading: "Our approach to information",
    body: [
      "We publish product details only after we have checked them. If something is still being confirmed, we say so.",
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
    heading: "Where our malunggay story begins",
    body: [
      "Before GINTAURA was a brand, there was the Pedeglorio family farm in Barangay Bagong Pook, San Pablo City, Laguna, south of Manila.",
      "Today, our farm partners care for the malunggay there and run the farm’s daily work with us.",
    ],
  },
  farmOrigins: {
    status: "published",
    heading: "From Humble Beginnings",
    body: [
      "The farm’s story began with poultry and livestock.",
      "Malunggay was first grown partly as feed for the farm’s goats. The plants multiplied, and with them came an opportunity to grow more and explore the crop’s commercial potential.",
      "What began as a practical farming decision gradually became a longer-term commitment to growing malunggay.",
    ],
  },
  farmHistory: {
    status: "draft",
    heading: "Our agricultural history",
    body: ["The farm has been operating for approximately seven years."],
  },
  farmCultivation: {
    status: "published",
    heading: "Cultivated with Care",
    body: [
      "Together with our farm partners, we cultivate malunggay in San Pablo City, with recurring harvests guided by growing conditions and farm operations.",
      "Malunggay (Moringa oleifera) can be grown from cuttings, which are planted and cared for until new leaves appear.",
      "The four products we are preparing are all made with malunggay.",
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
  wholesaleTeaser: {
    status: "published",
    heading: "Interested in Philippine Moringa Products?",
    body: [
      "GINTAURA welcomes inquiries from businesses interested in Philippine moringa products, including buyers in Japan, South Korea, Canada and the Philippines.",
      "Contact our team to discuss product formats, specifications, packaging requirements, and potential wholesale opportunities.",
      "International fulfillment, documentation, and commercial arrangements are subject to confirmation.",
    ],
  },
  wholesaleNextSteps: {
    status: "published",
    heading: "What happens next",
    body: [
      "We review your request and tell you what we can and cannot confirm. An inquiry is not an order.",
    ],
  },
  wholesaleNotice: {
    status: "published",
    heading: "Please note",
    body: [
      "We do not yet offer online ordering or standard international shipping. Pricing, documents, export arrangements and delivery are subject to confirmation.",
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

/** What a wholesale buyer should tell us in the first message. */
export const inquiryChecklist = [
  "The product you need",
  "Estimated quantity",
  "Your country",
  "Intended use",
  "Specification or test requirements",
  "Packaging and labeling needs",
  "Your target date",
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
