"use server";

import { redirect } from "next/navigation";
import { currentAccess } from "@/lib/access";
import type { Result } from "@/lib/result";
import { database } from "@/lib/supabase";

export type Setup = { error: string } | { factorId: string; picture: string; secret: string };

/** Starts linking an authenticator app. Only possible while no app is linked yet. */
export async function startSetup(): Promise<Setup> {
  if (!(await currentAccess())?.needs_second_step) redirect("/");
  const { auth } = await database();
  const { data: factors } = await auth.mfa.listFactors();
  if (factors?.totp.length) redirect("/second-step");
  // Clears any setup that was started earlier but not finished.
  for (const { id, status } of factors?.all ?? []) {
    if (status === "unverified") await auth.mfa.unenroll({ factorId: id });
  }
  const { data, error } = await auth.mfa.enroll({ factorType: "totp", issuer: "GINTAURA Portal" });
  if (error) return { error: "Setup could not start. Try again." };
  return { factorId: data.id, picture: data.totp.qr_code, secret: data.totp.secret };
}

export async function confirmCode(_: Result, form: FormData): Promise<Result> {
  const { auth } = await database();
  const { error } = await auth.mfa.challengeAndVerify({
    factorId: String(form.get("factorId")),
    code: String(form.get("code") ?? "").replace(/\s/g, ""),
  });
  if (error) return { error: "That code did not work. Wait for the next one and try again." };
  redirect("/");
}
