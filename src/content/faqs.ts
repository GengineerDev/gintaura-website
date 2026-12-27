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
  {
    status: "published",
    question: "Do you have product specifications?",
    answer:
      "We are confirming specifications for each product. If you have a requirement, send it to us and we will tell you what can be confirmed.",
  },
  {
    status: "published",
    question: "Where is your malunggay grown?",
    answer:
      "We grow malunggay at the Pedeglorio family farm in San Pablo City, Laguna. Sourcing for each product will be confirmed when it becomes available.",
  },
  {
    status: "published",
    question: "I am in the Philippines. Can I send an inquiry?",
    answer:
      "Yes. You can email or message us about a single product or a wholesale order. Online ordering is not open yet.",
  },
  {
    status: "published",
    question: "Which packaging formats are you considering?",
    answer:
      "Packaging for each product is being finalized. If you are buying for a business, tell us your requirements.",
  },
];
