import { describe, expect, it } from "vitest";
import { parseCampaign } from "./campaign";
import { resolveAnalyticsConfig } from "./config";

const env = { META_PIXEL_ID: "1234567890", GA_MEASUREMENT_ID: "G-TEST1234" };

describe("resolveAnalyticsConfig", () => {
  it("stays off until the privacy policy is published", () => {
    expect(resolveAnalyticsConfig(env, false)).toBeNull();
  });
  it("stays off without a valid account id", () => {
    expect(resolveAnalyticsConfig({}, true)).toBeNull();
    expect(resolveAnalyticsConfig({ META_PIXEL_ID: "');alert(1)//" }, true)).toBeNull();
  });
  it("turns on when everything is ready", () => {
    expect(resolveAnalyticsConfig(env, true)).toEqual({
      metaPixelId: "1234567890",
      gaId: "G-TEST1234",
    });
  });
});

describe("parseCampaign", () => {
  it("keeps campaign labels and ignores everything else", () => {
    expect(
      parseCampaign("?utm_source=instagram&utm_campaign=feb_2027<script>&email=a@b.c"),
    ).toBe("utm_source=instagram; utm_campaign=feb_2027script");
  });
});
