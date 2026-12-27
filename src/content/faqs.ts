import type { Faq } from "@/features/content/types";

export const faqs: readonly Faq[] = [
  {
    status: "published",
    question: "What is GINTAURA?",
    answer:
      "GINTAURA is a new Philippine brand built around malunggay, known internationally as moringa. It grew out of the Pedeglorio family farm in San Pablo, Laguna.",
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
      "Our first four products are malunggay (moringa) powder, flakes, capsules and tea.",
  },
  {
    status: "published",
    question: "Can I order now?",
    answer:
      "Not yet. All four products are marked Coming Soon. Prices, sizes and ordering details will appear on each product page once they are confirmed.",
  },
  {
    status: "published",
    question: "Is malunggay the same as moringa?",
    answer:
      "Yes. Malunggay is the Filipino name for Moringa oleifera, a tree whose leaves are widely used in Filipino cooking.",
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
  // Added at the end, because the first Sanity import numbered questions by position.
  {
    status: "published",
    question: "Do you accept wholesale inquiries?",
    answer:
      "Yes. Tell us the product, quantity and country. Terms are confirmed case by case.",
  },
  {
    status: "published",
    question: "Do you ship outside the Philippines?",
    answer:
      "We do not have standard international shipping yet. You are welcome to send an inquiry, and we will tell you what can be confirmed.",
  },
  {
    status: "published",
    question: "Can you supply custom packaging or labels?",
    answer: "Share your requirements with us. Options are subject to confirmation.",
  },
];
