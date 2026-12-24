import { cacheLife } from "next/cache";

/** Refreshed daily, so the footer rolls over at New Year without a deployment. */
export async function CopyrightYear() {
  "use cache";
  // The long expiry lets pages stay up through a long Sanity outage.
  cacheLife({ stale: 300, revalidate: 86_400, expire: 31_536_000 });
  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(new Date());
}
