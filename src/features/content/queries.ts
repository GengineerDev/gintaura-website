import { siteConfig } from "@/config/site";
import { business } from "@/content/business";
import { faqs } from "@/content/faqs";
import { pageBlocks, type PageBlockId } from "@/content/pages";
import { policies } from "@/content/policies";
import { getCmsContent } from "@/features/cms/client";
import { isSocialUrl } from "./social";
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
 * The only way pages read editable content. Sanity is used when it is
 * configured; otherwise, and for anything it lacks, `src/content` is used.
 * Policies always come from `src/content`.
 */
function isVisible(status: ContentStatus): boolean {
  return status === "published" || siteConfig.showDrafts;
}

export async function getBusiness(): Promise<BusinessDetails> {
  const cms = await getCmsContent();
  return cms ? { ...business, ...cms.business } : business;
}

export async function getBlock(id: PageBlockId): Promise<ContentBlock | null> {
  const block: ContentBlock = (await getCmsContent())?.pageText[id] ?? pageBlocks[id];
  const complete = block.heading !== "" && block.body.length > 0;
  return isVisible(block.status) && complete ? block : null;
}

export async function getFaqs(): Promise<Faq[]> {
  const all = (await getCmsContent())?.faqs ?? faqs;
  return all.filter((faq) => isVisible(faq.status) && faq.answer !== "");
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
  const { social } = await getBusiness();
  return (Object.keys(socialLabels) as SocialPlatform[]).flatMap((platform) => {
    const url = social[platform];
    return url && isSocialUrl(platform, url) ? [{ platform, label: socialLabels[platform], url }] : [];
  });
}
