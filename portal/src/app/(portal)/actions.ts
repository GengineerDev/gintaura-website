"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { requireAccess } from "@/lib/access";
import { explain } from "@/lib/errors";
import type { Result } from "@/lib/result";
import { database } from "@/lib/supabase";
import type { PackageState } from "@/lib/types";

/** Every rule is checked again by the database function that each action calls. */
const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const optional = (form: FormData, name: string) => text(form, name) || null;

async function save(name: string, args: Record<string, unknown>, message = "Saved."): Promise<Result> {
  await requireAccess("administrator");
  const { error } = await (await database()).rpc(name, args);
  if (error) return { error: explain(error) };
  refresh();
  return { message };
}

export type MoveOutcome = "saved" | "unchanged" | "not_allowed" | "needs_note" | "not_found";

export async function movePackages(
  codes: string[],
  toState: PackageState,
  note: string,
): Promise<{ error: string } | { results: { code: string; outcome: MoveOutcome }[] }> {
  await requireAccess("administrator", "plantation");
  const { data, error } = await (await database()).rpc("move_packages", {
    p_codes: codes,
    p_to_state: toState,
    p_note: note,
  });
  return error ? { error: explain(error) } : { results: data };
}

const outcomes: Record<MoveOutcome, Result> = {
  saved: { message: "Saved." },
  unchanged: { message: "It already had this status." },
  not_allowed: { error: "Your role cannot make this change. Ask an administrator." },
  needs_note: { error: "Write a reason first." },
  not_found: { error: "That code was not found." },
};

export async function moveOnePackage(code: string, _: Result, form: FormData): Promise<Result> {
  const reply = await movePackages([code], text(form, "state") as PackageState, text(form, "note"));
  if ("error" in reply) return reply;
  refresh();
  return outcomes[reply.results[0].outcome];
}

export async function createBatch(_: Result, form: FormData): Promise<Result> {
  await requireAccess("administrator");
  const { data, error } = await (await database()).rpc("create_batch", {
    p_product_id: optional(form, "product"),
    p_made_on: optional(form, "made_on"),
    p_expires_on: optional(form, "expires_on"),
  });
  if (error) return { error: explain(error) };
  redirect(`/batches/${data}`);
}

export async function createStickers(batchId: string, _: Result, form: FormData): Promise<Result> {
  await requireAccess("administrator");
  const { data, error } = await (await database()).rpc("create_stickers", {
    p_batch_id: batchId,
    p_size_id: optional(form, "size"),
    p_quantity: Number(text(form, "quantity")),
  });
  if (error) return { error: explain(error) };
  redirect(`/sheets/${data}`);
}

export async function saveProduct(_: Result, form: FormData): Promise<Result> {
  return save("save_product", {
    p_id: optional(form, "id"),
    p_name: text(form, "name"),
    p_batch_prefix: text(form, "prefix"),
  });
}

export async function saveSize(_: Result, form: FormData): Promise<Result> {
  const limit = text(form, "limit");
  return save("save_size", {
    p_id: optional(form, "id"),
    p_product_id: optional(form, "product"),
    p_label: text(form, "label"),
    p_low_stock_limit: limit === "" ? null : Number(limit),
  });
}

export async function savePerson(_: Result, form: FormData): Promise<Result> {
  return save("save_person", {
    p_id: optional(form, "id"),
    p_email: text(form, "email"),
    p_full_name: text(form, "name"),
    p_role: text(form, "role"),
    p_active: form.get("active") === "on",
  });
}

export async function changePassword(_: Result, form: FormData): Promise<Result> {
  await requireAccess();
  const password = String(form.get("password") ?? "");
  if (password.length < 12) return { error: "Use at least 12 characters." };
  if (password !== form.get("again")) return { error: "The two passwords are not the same." };
  const { error } = await (await database()).auth.updateUser({ password });
  return error ? { error: "The password was not changed. Try a different one." } : { message: "Password changed." };
}
