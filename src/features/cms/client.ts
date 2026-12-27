import { cacheLife } from "next/cache";
import { reviewBuiltInContent } from "@/config/content-review";
import { type CmsConfig, resolveCmsConfig } from "./config";
import { type CmsContent, mapCmsContent } from "./map-content";
import { contentQuery } from "./query";

const REFRESH_SECONDS = 5 * 60;
const KEEP_SECONDS = 365 * 24 * 60 * 60;

/** Reads published content only. No password or token is involved. */
async function fetchContent(config: CmsConfig): Promise<CmsContent | null> {
  const url = new URL(
    `https://${config.projectId}.apicdn.sanity.io/v2025-02-19/data/query/${config.dataset}`,
  );
  url.searchParams.set("query", contentQuery);
  url.searchParams.set("perspective", "published");
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`Sanity replied with status ${response.status}`);
  const { result } = (await response.json()) as { result?: unknown };
  return mapCmsContent(result, config);
}

async function loadContent(config: CmsConfig): Promise<CmsContent | null> {
  "use cache";
  // Pages check for changes every five minutes, and are kept while Sanity is down.
  cacheLife({ stale: REFRESH_SECONDS, revalidate: REFRESH_SECONDS, expire: KEEP_SECONDS });
  try {
    return await fetchContent(config);
  } catch (error) {
    console.error("Sanity content is unavailable:", error instanceof Error ? error.message : error);
    // A new deployment has no earlier pages to keep, so it uses built-in content.
    if (process.env.NEXT_PHASE === "phase-production-build") return null;
    // On the running site, failing here makes Next.js keep the last good page.
    throw error;
  }
}

/** null means "use the built-in content in `src/content`". */
export async function getCmsContent(): Promise<CmsContent | null> {
  if (reviewBuiltInContent && process.env.VERCEL_ENV === "preview") return null;
  const config = resolveCmsConfig({
    SANITY_PROJECT_ID: process.env.SANITY_PROJECT_ID,
    SANITY_DATASET: process.env.SANITY_DATASET,
  });
  return config ? loadContent(config) : null;
}
