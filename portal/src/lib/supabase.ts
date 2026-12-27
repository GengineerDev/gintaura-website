import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cookieOptions, settings } from "./settings";

/** Acts as the signed-in person. The database decides what they may see and do. */
export async function database() {
  const store = await cookies();
  const { url, key } = settings();
  return createServerClient(url, key, {
    cookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          for (const { name, value, options } of items) store.set(name, value, options);
        } catch {
          // Pages cannot set cookies. proxy.ts has already renewed the session.
        }
      },
    },
  });
}
