import { policies } from "@/content/policies";

/**
 * Nothing may collect personal data until the privacy policy is approved.
 * Reads the real status, so reviewing drafts does not switch anything on.
 */
export function isPrivacyPolicyPublished(): boolean {
  return policies.some(
    ({ slug, status }) => slug === "privacy-policy" && status === "published",
  );
}

/** Identifies which version of the policy a person agreed to, as YYYY-MM-DD. */
export function getPrivacyPolicyDate(): string {
  return policies.find(({ slug }) => slug === "privacy-policy")?.effectiveOn ?? "not set";
}
