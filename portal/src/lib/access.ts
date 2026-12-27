import "server-only";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { database } from "./supabase";
import type { Role } from "./types";

export type Access = {
  full_name: string;
  email: string;
  role: Role;
  needs_second_step: boolean;
};

export const currentAccess = cache(async (): Promise<Access | null> => {
  const { data, error } = await (await database()).rpc("my_access").maybeSingle<Access>();
  // A visitor without a session is refused by the database (42501), which is not a fault.
  if (error && error.code !== "42501" && !error.code?.startsWith("PGRST3")) throw new Error(error.message);
  return data;
});

/** Every portal page and action starts here. */
export async function requireAccess(...roles: Role[]): Promise<Access> {
  const access = await currentAccess();
  if (!access) redirect("/login");
  if (access.needs_second_step) redirect("/second-step");
  if (roles.length > 0 && !roles.includes(access.role)) notFound();
  return access;
}
