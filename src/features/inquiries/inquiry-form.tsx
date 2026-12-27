"use client";

import Link from "next/link";
import { type ReactNode, useActionState, useEffect, useRef } from "react";
import { readCampaign } from "@/features/analytics/campaign";
import { track } from "@/features/analytics/tracker";
import { type InquiryState, submitInquiry } from "./actions";

const inputStyle =
  "mt-2 block w-full rounded-xl border-2 border-forest/60 bg-cream px-4 py-3 text-charcoal aria-invalid:border-[#a3271b]";

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 font-semibold text-[#a3271b]">
      {children}
    </p>
  );
}

export function InquiryForm() {
  const [state, action, pending] = useActionState<InquiryState, FormData>(
    submitInquiry,
    { status: "idle" },
  );
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);
  const handledRef = useRef(state);
  const { values, errors = {} } = state;

  useEffect(() => {
    // Runs once per reply, even when this page is hidden and shown again.
    if (handledRef.current === state) return;
    handledRef.current = state;
    if (state.status === "sent") track("Lead", { method: "contact form" });
    if (state.status === "invalid") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    } else {
      messageRef.current?.focus();
    }
  }, [state]);

  function submit(form: FormData) {
    form.set("campaign", readCampaign());
    action(form);
  }

  const invalid = (field: keyof typeof errors) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <form ref={formRef} action={submit} noValidate className="max-w-xl space-y-6">
      <p
        ref={messageRef}
        tabIndex={-1}
        role="status"
        className={
          state.status === "sent" || state.status === "failed"
            ? "rounded-2xl bg-sage px-6 py-5 text-forest"
            : "sr-only"
        }
      >
        {state.status === "sent" && "Thank you. We received your message and will reply soon."}
        {state.status === "failed" &&
          "Sorry, your message was not sent. Please wait a few minutes and try again."}
      </p>

      <div>
        <label htmlFor="name" className="font-semibold">Your name</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} defaultValue={values?.name} className={inputStyle} {...invalid("name")} />
        <FieldError id="name-error">{errors.name}</FieldError>
      </div>

      <p>Give us an email address, a mobile number, or both.</p>
      <div>
        <label htmlFor="email" className="font-semibold">Email address</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={200} defaultValue={values?.email} className={inputStyle} {...invalid("email")} />
        <FieldError id="email-error">{errors.email}</FieldError>
      </div>
      <div>
        <label htmlFor="mobile" className="font-semibold">Mobile number</label>
        <input id="mobile" name="mobile" type="tel" autoComplete="tel" maxLength={30} defaultValue={values?.mobile} className={inputStyle} {...invalid("mobile")} aria-describedby={errors.mobile ? "mobile-hint mobile-error" : "mobile-hint"} />
        <p id="mobile-hint" className="mt-2">Outside the Philippines, start with + and your country code.</p>
        <FieldError id="mobile-error">{errors.mobile}</FieldError>
      </div>

      <div>
        <label htmlFor="message" className="font-semibold">Your message</label>
        <textarea id="message" name="message" rows={6} required maxLength={2000} defaultValue={values?.message} className={inputStyle} {...invalid("message")} />
        <FieldError id="message-error">{errors.message}</FieldError>
      </div>

      <div hidden>
        <label htmlFor="company">Leave this empty</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input id="consent" name="consent" type="checkbox" value="yes" required className="mt-1 size-6 shrink-0 accent-forest" {...invalid("consent")} />
          <label htmlFor="consent">
            I agree that GINTAURA may use these details to reply to me, as described in the{" "}
            <Link href="/privacy-policy" className="text-forest underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        <FieldError id="consent-error">{errors.consent}</FieldError>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="min-h-13 rounded-full bg-forest px-8 font-semibold text-cream hover:bg-forest-deep disabled:opacity-70"
      >
        {pending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
