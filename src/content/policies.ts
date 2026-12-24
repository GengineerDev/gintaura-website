import type { Policy } from "@/features/content/types";

/**
 * Working templates, not legal advice. Each stays hidden until reviewed and
 * changed to "published". [Square brackets] mark details still to be supplied.
 */
export const policies: readonly Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    status: "draft",
    sections: [
      {
        heading: "Who we are",
        body: [
          "This website is operated by [registered business name], [registered address]. For privacy questions, contact our data protection officer at [privacy contact].",
        ],
      },
      {
        heading: "Information we collect",
        body: [
          "When you contact us or place an order, we collect the details you give us, such as your name, contact details and delivery address.",
          "With your permission, we also use cookies from Meta (Meta Pixel) and Google (Google Analytics) to understand how our website and ads are used. You can change your choice at any time through Cookie choices at the bottom of each page.",
        ],
      },
      {
        heading: "How we use it",
        body: [
          "We use your information to answer your inquiries, process and deliver orders, and meet our legal obligations. [Confirm all purposes and legal bases.]",
        ],
      },
      {
        heading: "Sharing and storage",
        body: [
          "We share information only with service providers who help us run the website and deliver orders. [List providers, storage locations and retention periods.]",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the Data Privacy Act of 2012, you may ask to access, correct or delete your personal information, object to its use, or file a complaint with the National Privacy Commission.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms",
    status: "draft",
    sections: [
      {
        heading: "Using this website",
        body: [
          "This website is operated by [registered business name]. By using it, you agree to these terms.",
        ],
      },
      {
        heading: "Product information",
        body: [
          "We aim to keep product information accurate. Information on this website is not medical advice.",
        ],
      },
      {
        heading: "Orders and prices",
        body: [
          "Prices are in Philippine pesos. [Confirm how orders are accepted, paid for and cancelled.]",
        ],
      },
      { heading: "Governing law", body: ["These terms follow the laws of the Philippines."] },
    ],
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy",
    status: "draft",
    sections: [
      { heading: "Delivery areas", body: ["[Confirm delivery coverage.]"] },
      { heading: "Fees and delivery times", body: ["[Confirm fees and estimates.]"] },
      { heading: "Delayed or lost parcels", body: ["[Confirm procedure.]"] },
    ],
  },
  {
    slug: "returns-policy",
    title: "Returns Policy",
    status: "draft",
    sections: [
      { heading: "Damaged or incorrect items", body: ["[Confirm procedure and time limit.]"] },
      { heading: "Refunds", body: ["[Confirm refund method and timing.]"] },
      {
        heading: "Your consumer rights",
        body: [
          "Nothing in this policy limits your rights under the Consumer Act of the Philippines.",
        ],
      },
    ],
  },
];
