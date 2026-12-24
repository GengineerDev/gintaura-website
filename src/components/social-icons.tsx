import type { SocialPlatform } from "@/features/content/types";

const paths: Record<SocialPlatform, string> = {
  facebook:
    "M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z",
  instagram:
    "M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm0 2.4A4.6 4.6 0 0 0 2.4 7v10A4.6 4.6 0 0 0 7 21.6h10a4.6 4.6 0 0 0 4.6-4.6V7A4.6 4.6 0 0 0 17 2.4H7Zm5 3.4a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4Zm0 2.4a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm6.4-4.2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z",
  tiktok:
    "M16.6 0h-4v16.3a3.4 3.4 0 1 1-3.4-3.4c.3 0 .7 0 1 .2V9a7.6 7.6 0 1 0 6.4 7.4V8a9.5 9.5 0 0 0 5.4 1.7v-4A5.5 5.5 0 0 1 16.6 0Z",
};

export function SocialIcon({ platform }: { platform: SocialPlatform }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d={paths[platform]} />
    </svg>
  );
}
