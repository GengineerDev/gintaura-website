export type AnalyticsConfig = { metaPixelId: string | null; gaId: string | null };

type AnalyticsEnv = { META_PIXEL_ID?: string; GA_MEASUREMENT_ID?: string };

/** Returns null, which removes all tracking code, unless everything is ready. */
export function resolveAnalyticsConfig(
  env: AnalyticsEnv,
  privacyPolicyPublished: boolean,
): AnalyticsConfig | null {
  if (!privacyPolicyPublished) return null;
  const pixel = env.META_PIXEL_ID?.trim() ?? "";
  const ga = env.GA_MEASUREMENT_ID?.trim() ?? "";
  const config = {
    metaPixelId: /^\d{5,20}$/.test(pixel) ? pixel : null,
    gaId: /^G-[A-Z0-9]{4,20}$/.test(ga) ? ga : null,
  };
  return config.metaPixelId || config.gaId ? config : null;
}
