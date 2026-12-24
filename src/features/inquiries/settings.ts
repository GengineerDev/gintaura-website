export type EmailSettings = { apiKey: string; from: string; to: string };

type InquiryEnv = {
  CONTACT_FORM_ENABLED?: string;
  RESEND_API_KEY?: string;
  INQUIRY_FROM_EMAIL?: string;
  INQUIRY_TO_EMAIL?: string;
};

/**
 * Returns null, which hides the form and refuses messages, unless the privacy
 * policy is approved, email is configured, and the owner has switched it on.
 */
export function resolveEmailSettings(
  env: InquiryEnv,
  privacyPolicyPublished: boolean,
): EmailSettings | null {
  if (!privacyPolicyPublished || env.CONTACT_FORM_ENABLED !== "true") return null;
  const { RESEND_API_KEY: apiKey, INQUIRY_FROM_EMAIL: from, INQUIRY_TO_EMAIL: to } = env;
  return apiKey && from && to ? { apiKey, from, to } : null;
}
