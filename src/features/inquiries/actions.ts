"use server";

import { headers } from "next/headers";
import { getPrivacyPolicyDate } from "@/features/content/readiness";
import { isRateLimited } from "./rate-limit";
import { isInquiryFormOpen, sendInquiryEmail } from "./send";
import {
  type InquiryErrors,
  type InquiryValues,
  normalizeMobile,
  validateInquiry,
} from "./validation";

export type InquiryState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values?: InquiryValues;
  errors?: InquiryErrors;
};

export async function submitInquiry(
  _previous: InquiryState,
  form: FormData,
): Promise<InquiryState> {
  const { values, errors } = validateInquiry(form);
  if (!isInquiryFormOpen()) return { status: "failed", values };

  // People never see this field. Automated senders usually fill it in.
  if (form.get("company")) return { status: "sent" };

  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const forwarded = (await headers()).get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(forwarded.split(",")[0].trim(), Date.now())) {
    return { status: "failed", values };
  }

  const campaign = form.get("campaign");
  const sent = await sendInquiryEmail({
    subject: `Website inquiry from ${values.name}`,
    replyTo: values.email || undefined,
    text: [
      `Name: ${values.name}`,
      `Email: ${values.email || "not given"}`,
      // Also as typed: a Japanese number without +81 looks like a Philippine one.
      `Mobile: ${values.mobile ? `${normalizeMobile(values.mobile)} (typed as ${values.mobile})` : "not given"}`,
      ...(typeof campaign === "string" && campaign
        ? [`Campaign: ${campaign.replace(/\s+/g, " ").slice(0, 500)}`]
        : []),
      "",
      values.message,
      "",
      // Validation refuses the form without this agreement. The email is the record of it.
      `The sender ticked: I agree that GINTAURA may use these details to reply to me. Privacy Policy effective ${getPrivacyPolicyDate()}. Sent ${new Date().toISOString()}.`,
    ].join("\n"),
  });
  return sent ? { status: "sent" } : { status: "failed", values };
}
