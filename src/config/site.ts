/** Vercel supplies its own hostname, so the first deployment needs no setup. */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercelHost ? `https://${vercelHost}` : "http://localhost:3000";
}

/** Search engines are kept out until this is explicitly switched on at launch. */
const indexable = process.env.SITE_INDEXABLE === "true";

/** Site-wide technical settings. Editable business content is in `src/content`. */
export const siteConfig = {
  name: "GINTAURA",
  title: "GINTAURA | Philippine Moringa (Malunggay) Products",
  description:
    "GINTAURA is a Philippine moringa (malunggay) brand. Explore our powder, flakes, capsules and tea, all coming soon, or send a wholesale inquiry.",
  url: resolveSiteUrl().replace(/\/+$/, ""),
  locale: "en-PH",
  indexable,
  /** Shows unapproved drafts for internal review. Never active on an indexable site. */
  showDrafts: process.env.SHOW_DRAFT_CONTENT === "true" && !indexable,
} as const;
