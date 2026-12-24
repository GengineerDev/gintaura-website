import type { Faq } from "@/features/content/types";

export const faqs: readonly Faq[] = [
  {
    status: "published",
    question: "What is GINTAURA?",
    answer:
      "GINTAURA is a Filipino natural-products brand. It is rooted in a family agricultural operation in San Pablo, Laguna.",
  },
  {
    status: "published",
    question: "What does the name GINTAURA mean?",
    answer:
      "It combines ginto, the Filipino word for gold, with aura, which speaks of essence, vitality and presence.",
  },
  {
    status: "published",
    question: "Which products are you preparing?",
    answer:
      "Our first four products are Malunggay Capsules, Malunggay Powder, Malunggay Flakes and Malunggay Tea.",
  },
  {
    status: "published",
    question: "Can I order now?",
    answer:
      "Not yet. All four products are marked Coming Soon. Prices, sizes and ordering details will appear on each product page once they are confirmed.",
  },
  {
    status: "published",
    question: "What is malunggay?",
    answer:
      "Malunggay is the Filipino name for Moringa oleifera, a tree whose leaves are widely used in Filipino cooking.",
  },
  {
    status: "published",
    question: "Will you offer products other than malunggay?",
    answer:
      "We are starting with malunggay, and we hope to add other botanical and natural products in the future.",
  },
  {
    status: "draft",
    question: "Where do you deliver, and how much is shipping?",
    answer: "",
  },
  { status: "draft", question: "How can I pay?", answer: "" },
  { status: "draft", question: "Can I return a product?", answer: "" },
];
