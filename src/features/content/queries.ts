import { siteConfig } from "@/config/site";
import { business } from "@/content/business";
import { faqs } from "@/content/faqs";
import { pageBlocks, type PageBlockId } from "@/content/pages";
import { policies } from "@/content/policies";
import type {
  BusinessDetails,
  ContentBlock,
  ContentStatus,
  Faq,
  Policy,
  PolicySlug,
  SocialPlatform,
} from "./types";

/**
 * The only way pages read editable content, so its source can move to a CMS
 * without changing any page.
 */
function isVisible(status: ContentStatus): boolean {
  return status === "published" || siteConfig.showDrafts;
}

export async function getBusiness(): Promise<BusinessDetails> {
  return business;
}

export async function getBlock(id: PageBlockId): Promise<ContentBlock | null> {
  const block: ContentBlock = pageBlocks[id];
  return isVisible(block.status) && block.body.length > 0 ? block : null;
}

export async function getFaqs(): Promise<Faq[]> {
  return faqs.filter((faq) => isVisible(faq.status) && faq.answer !== "");
}

export async function getPolicy(slug: PolicySlug): Promise<Policy | null> {
  const policy = policies.find((item) => item.slug === slug);
  return policy && isVisible(policy.status) ? policy : null;
}

const socialLabels: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  tiktok: "TikTok",
};

export type SocialLink = { platform: SocialPlatform; label: string; url: string };

/** Only confirmed profiles. Unconfirmed ones never reach the page. */
export async function getSocialLinks(): Promise<SocialLink[]> {
  return (Object.keys(socialLabels) as SocialPlatform[]).flatMap((platform) => {
    const url = business.social[platform];
    return url ? [{ platform, label: socialLabels[platform], url }] : [];
  });
}
