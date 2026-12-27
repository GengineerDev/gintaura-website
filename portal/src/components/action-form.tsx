"use client";

import { type ReactNode, useActionState } from "react";
import type { Result } from "@/lib/result";
import { buttonStyle, quietButtonStyle } from "./ui";

type ActionFormProps = {
  action: (previous: Result, form: FormData) => Promise<Result>;
  submit: string;
  children?: ReactNode;
  className?: string;
  quiet?: boolean;
};

/** A form that says plainly whether it was saved. */
export function ActionForm({ action, submit, children, className = "space-y-4", quiet }: ActionFormProps) {
  const [result, run, pending] = useActionState(action, {});
  return (
    <form action={run} className={className}>
      {children}
      <button disabled={pending} className={quiet ? quietButtonStyle : buttonStyle}>
        {pending ? "Saving…" : submit}
      </button>
      <p role="status" className={`font-semibold ${result.error ? "text-alert" : "text-forest"}`}>
        {result.error ?? result.message}
      </p>
    </form>
  );
}
