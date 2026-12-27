import type { PostgrestError } from "@supabase/supabase-js";

/** Messages written for people in the database functions are shown; anything else is not. */
export function explain(error: PostgrestError): string {
  if (error.code === "P0001" || error.code === "42501") return error.message;
  console.error("Database error", error.code, error.message);
  return "This was not saved. Check what you entered and try again.";
}
