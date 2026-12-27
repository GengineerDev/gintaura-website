"use server";

import { redirect } from "next/navigation";
import type { Result } from "@/lib/result";
import { database } from "@/lib/supabase";

export async function signIn(_: Result, form: FormData): Promise<Result> {
  const { auth } = await database();
  const { error } = await auth.signInWithPassword({
    email: String(form.get("email") ?? "").trim(),
    password: String(form.get("password") ?? ""),
  });
  if (error?.status === 429) return { error: "Too many tries. Wait a few minutes, then try again." };
  if (error?.status && error.status < 500) return { error: "The email or password is not correct." };
  if (error) return { error: "The portal could not be reached. Check your connection and try again." };
  redirect("/");
}

export async function signOut() {
  await (await database()).auth.signOut({ scope: "local" });
  redirect("/login");
}
