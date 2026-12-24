import { isPrivacyPolicyPublished } from "@/features/content/readiness";
import { type AnalyticsConfig, resolveAnalyticsConfig } from "./config";

export function getAnalyticsConfig(): AnalyticsConfig | null {
  return resolveAnalyticsConfig(
    {
      META_PIXEL_ID: process.env.META_PIXEL_ID,
      GA_MEASUREMENT_ID: process.env.GA_MEASUREMENT_ID,
    },
    isPrivacyPolicyPublished(),
  );
}
