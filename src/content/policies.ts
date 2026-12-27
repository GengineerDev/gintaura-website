import type { Policy } from "@/features/content/types";

/**
 * Working templates, not legal advice. Each stays hidden until reviewed and
 * changed to "published" with an effective date. [Square brackets] mark details
 * still to be supplied.
 */
export const policies: readonly Policy[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    status: "draft",
    effectiveOn: null,
    sections: [
      {
        heading: "Who we are",
        body: [
          "GINTAURA is a Philippine brand of malunggay (moringa) products. This website, gintaura.com, is operated by [registered business name or owner’s full name], [address]. “We” and “us” in this policy mean this operator.",
          "For any privacy question or request, contact [name and role of the privacy contact] at gintaura.ph@gmail.com.",
        ],
      },
      {
        heading: "Information you give us",
        body: [
          "When you email us, we receive your email address and whatever you choose to send. When our contact form is available, it asks for your name, your message, and an email address or mobile number so we can reply. If you came from one of our ads and accepted cookies, the name of that ad campaign is sent with your message.",
          "When you message us on Facebook or Instagram, we see your profile name and what you write. Those services also handle your information under their own privacy policies.",
          "Please do not send us health records, identification numbers, or bank or card details. We do not need them to answer you.",
          "This website does not take orders or payments yet. We will update this policy before it does.",
        ],
      },
      {
        heading: "Information collected automatically",
        body: [
          "Like most websites, our hosting provider receives basic technical details when you visit, such as your internet (IP) address, the type of browser you use, and the page you asked for. This is needed to deliver the website and keep it secure.",
          "If you play our video, it is sent to you by our video storage provider, which receives the same kind of technical details.",
        ],
      },
      {
        heading: "Cookies and advertising",
        body: [
          "We may use optional cookies from Google Analytics and the Meta Pixel. They load only if you choose Accept when asked. They help us count visits, see which pages and products people view and which contact links they use, and learn whether our Facebook and Instagram ads work. Meta and Google may also use this information under their own policies.",
          "If you choose Decline, these tools do not load, and the website works the same way.",
          "We do not send Google or Meta the name, contact details or message you enter in our contact form.",
          "Your browser remembers your answer. When these tools are in use, you can change it at any time through Cookie choices at the bottom of each page.",
        ],
      },
      {
        heading: "Why we use your information",
        body: [
          "We use what you send us to answer your questions, discuss wholesale inquiries, and keep a record of our conversation. We do this because you agreed to it, or because you asked us to take steps toward a possible purchase.",
          "We use technical details to run and protect the website, which is in our legitimate interest. We use optional cookies only with your consent.",
          "We may also use information when the law requires it. We do not sell your information, and we do not use it to make automatic decisions about you.",
        ],
      },
      {
        heading: "Who receives it",
        body: [
          "Your messages are read by [who can open the GINTAURA inbox and social-media accounts].",
          "These companies process information for us: Vercel, which hosts the website; Resend, which delivers contact-form messages; Google, which provides our email inbox and Google Analytics; Meta, which provides Facebook, Instagram and the Meta Pixel; and Sanity, which stores our video.",
          "These companies may keep information on computers outside the Philippines. We may also give information to authorities when the law requires it.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep inquiries for [retention period for inquiries], then delete them. We may keep a message longer if we need it for an order, a dispute or a legal requirement.",
          "The website itself does not keep a copy of contact-form messages. If we use Google Analytics, visit details are kept for [Google Analytics retention setting].",
        ],
      },
      {
        heading: "How we protect it",
        body: [
          "The website uses an encrypted connection. [Other safeguards in use, such as two-step sign-in on the email inbox.] No system is completely safe. If your information is involved in a serious breach, we will follow the notification rules that apply.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Under the Data Privacy Act of 2012, you may ask us what information we hold about you and get a copy of it. You may also ask us to correct it, block or delete it, or stop using it, and you may withdraw your consent at any time. You may have the right to claim damages if you are harmed by misuse of your information.",
          "To make a request, email gintaura.ph@gmail.com. We may ask a question to confirm that it is really you. We aim to answer within [response time].",
          "You may also file a complaint with the National Privacy Commission at privacy.gov.ph.",
        ],
      },
      {
        heading: "Children",
        body: [
          "This website is for adults. If you are under 18, please ask a parent or guardian to contact us for you. If we learn that a child has sent us personal information without that permission, we will delete it.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "If we change how we use personal information, we will update this page and its date. If a change needs your consent, we will ask you first.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms",
    status: "draft",
    effectiveOn: null,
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
    effectiveOn: null,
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
    effectiveOn: null,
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
