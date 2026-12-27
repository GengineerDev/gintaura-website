import type { ContentBlock, Faq } from "@/features/content/types";
import { business } from "../../content/business.ts";
import { faqs } from "../../content/faqs.ts";
import { pageBlocks } from "../../content/pages.ts";
import { products } from "../../content/products.ts";

/** Names editors see for each text, so they know where it appears. */
export const pageTextNames: Record<keyof typeof pageBlocks, string> = {
  about: "Home: About GINTAURA",
  farmTeaser: "Home: Our farm",
  beginning: "Our Story: The beginning",
  approach: "Our Story: Our approach to information",
  storyFarm: "Our Story: The farm",
  name: "Our Story: The name",
  mission: "Our Story: Mission",
  vision: "Our Story: Vision",
  farmIntroduction: "Our Farm: Introduction",
  farmOrigins: "Our Farm: From humble beginnings",
  farmHistory: "Our Farm: History",
  farmCultivation: "Our Farm: Malunggay",
  farmProduction: "Our Farm: Production and processing",
  farmPartnerships: "Our Farm: Partnerships",
  wholesaleTeaser: "Home: Wholesale buyers",
  wholesaleNextSteps: "Wholesale: What happens next",
  wholesaleNotice: "Wholesale: Please note",
};

/**
 * Published Sanity documents can be read by anyone, even if the website hides
 * them, so unapproved text is imported as a draft that only editors can see.
 */
function documentId(id: string, status: ContentBlock["status"]) {
  return status === "published" ? id : `drafts.${id}`;
}

/** The site's built-in content as Sanity documents, for the first import. */
export function buildSeed(): Record<string, unknown>[] {
  return [
    {
      _id: "businessDetails",
      _type: "businessDetails",
      ...business.contact,
      ...business.social,
    },
    ...(Object.entries(pageBlocks) as [keyof typeof pageBlocks, ContentBlock][]).map(
      ([key, { heading, body, status }]) => ({
        _id: documentId(`pageText-${key}`, status),
        _type: "pageText",
        name: pageTextNames[key],
        heading,
        body: body.join("\n\n"),
        visible: status === "published",
      }),
    ),
    ...faqs.map(({ question, answer, status }: Faq, index) => ({
      _id: documentId(`faq-${index + 1}`, status),
      _type: "faq",
      question,
      answer,
      visible: status === "published",
      order: (index + 1) * 10,
    })),
    ...products.map(({ slug, name, category, shortDescription }, index) => ({
      _id: `product-${slug}`,
      _type: "product",
      name,
      slug: { _type: "slug", current: slug },
      category,
      shortDescription,
      status: "comingSoon",
      detailsApproved: false,
      order: (index + 1) * 10,
    })),
  ].map((document) =>
    // Sanity has no empty values; a missing field means "not confirmed".
    Object.fromEntries(
      Object.entries(document).filter(([, value]) => value !== null && value !== ""),
    ),
  );
}
