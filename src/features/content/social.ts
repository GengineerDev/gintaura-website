import type { SocialPlatform } from "./types";

const hosts: Record<SocialPlatform, string[]> = {
  facebook: ["facebook.com", "www.facebook.com", "m.facebook.com", "fb.com", "www.fb.com"],
  instagram: ["instagram.com", "www.instagram.com"],
  tiktok: ["tiktok.com", "www.tiktok.com"],
};

/** True only for a page (not just the homepage) on the platform's own website. */
export function isSocialUrl(platform: SocialPlatform, value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      hosts[platform].includes(url.hostname) &&
      url.pathname.length > 1
    );
  } catch {
    return false;
  }
}
