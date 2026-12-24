export type CmsConfig = { projectId: string; dataset: string };

/**
 * Returns null when Sanity is not configured, and the site then uses the
 * content in `src/content`. Neither value is secret.
 */
export function resolveCmsConfig(env: {
  SANITY_PROJECT_ID?: string;
  SANITY_DATASET?: string;
}): CmsConfig | null {
  const projectId = env.SANITY_PROJECT_ID?.trim() ?? "";
  const dataset = env.SANITY_DATASET?.trim() || "production";
  return /^[a-z0-9]+$/.test(projectId) && /^[a-z0-9_-]+$/.test(dataset)
    ? { projectId, dataset }
    : null;
}
