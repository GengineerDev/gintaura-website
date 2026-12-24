import "server-only";
import { isPrivacyPolicyPublished } from "@/features/content/readiness";

type EmailSettings = { apiKey: string; from: string; to: string };

function emailSettings(): EmailSettings | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  const to = process.env.INQUIRY_TO_EMAIL;
  return apiKey && from && to ? { apiKey, from, to } : null;
}

/** The form appears only when messages can arrive and the policy is approved. */
export function isInquiryFormOpen(): boolean {
  return isPrivacyPolicyPublished() && emailSettings() !== null;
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
