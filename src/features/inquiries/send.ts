import "server-only";
import { isPrivacyPolicyPublished } from "@/features/content/readiness";
import { resolveEmailSettings } from "./settings";

function emailSettings() {
  return resolveEmailSettings(
    {
      CONTACT_FORM_ENABLED: process.env.CONTACT_FORM_ENABLED,
      RESEND_API_KEY: process.env.RESEND_API_KEY,
      INQUIRY_FROM_EMAIL: process.env.INQUIRY_FROM_EMAIL,
      INQUIRY_TO_EMAIL: process.env.INQUIRY_TO_EMAIL,
    },
    isPrivacyPolicyPublished(),
  );
}

export function isInquiryFormOpen(): boolean {
  return emailSettings() !== null;
}

type InquiryEmail = { subject: string; text: string; replyTo?: string };

/** The only code that knows the email provider (Resend). */
export async function sendInquiryEmail(email: InquiryEmail): Promise<boolean> {
  const settings = emailSettings();
  if (!settings) return false;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: settings.from,
        to: [settings.to],
        subject: email.subject,
        text: email.text,
        ...(email.replyTo && { reply_to: email.replyTo }),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    // Log the status only: the message contains personal details.
    if (!response.ok) console.error("Inquiry email rejected", response.status);
    return response.ok;
  } catch (error) {
    console.error("Inquiry email failed", error instanceof Error ? error.name : "unknown");
    return false;
  }
}
