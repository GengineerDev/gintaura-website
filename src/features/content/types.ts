/** "draft" text is never shown publicly. Change to "published" once approved. */
export type ContentStatus = "draft" | "published";

export type ContentBlock = {
  status: ContentStatus;
  heading: string;
  /** One entry per paragraph. An empty list hides the block. */
  body: string[];
};

export type Faq = { status: ContentStatus; question: string; answer: string };

export type PolicySlug =
  | "privacy-policy"
  | "terms"
  | "shipping-policy"
  | "returns-policy";

export type Policy = {
  slug: PolicySlug;
  title: string;
  status: ContentStatus;
  /** YYYY-MM-DD. Set when publishing, and change it with every new version. */
  effectiveOn: string | null;
  sections: { heading: string; body: string[] }[];
};

export type SocialPlatform = "facebook" | "instagram" | "tiktok";

export type BusinessDetails = {
  tagline: string;
  shortDescription: string;
  socialHandle: string;
  /** null = not confirmed; the link is hidden everywhere. */
  social: Record<SocialPlatform, string | null>;
  contact: { phone: string | null; email: string | null; address: string | null };
};
