import { cacheLife } from "next/cache";

/** Refreshed daily, so the footer rolls over at New Year without a deployment. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Intl.DateTimeFormat("en-PH", {
    year: "numeric",
    timeZone: "Asia/Manila",
  }).format(new Date());
}
