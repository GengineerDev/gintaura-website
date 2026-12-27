import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Suspense } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { themeScript } from "@/components/theme";
import { ThemeBrowserBar } from "@/components/theme-toggle";
import { siteConfig } from "@/config/site";
import { Analytics, ConsentBanner } from "@/features/analytics/analytics";
import { getAnalyticsConfig } from "@/features/analytics/server";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  robots: { index: siteConfig.indexable, follow: siteConfig.indexable },
  // Proves to Google Search Console that GINTAURA owns the site. Public, and must stay.
  verification: { google: "E6Xm-BglX_aCrfW-jmHlvNK4OXNA5xxdJ6lrCYRuW6w" },
};

export const viewport: Viewport = { themeColor: "#F5EFE3" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const analytics = getAnalyticsConfig();
  return (
    <html
      lang={siteConfig.locale}
      // The script below may add the saved theme before React starts.
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-forest px-6 py-3 font-semibold text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteFooter />
        <Suspense fallback={null}>
          <ThemeBrowserBar />
        </Suspense>
        {analytics && (
          <>
            <ConsentBanner />
            <Suspense fallback={null}>
              <Analytics config={analytics} />
            </Suspense>
          </>
        )}
      </body>
    </html>
  );
}
