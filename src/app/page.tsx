import { siteConfig } from "@/config/site";

/** Temporary placeholder until the website requirements are implemented. */
export default function HomePage() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-3xl font-semibold">{siteConfig.name}</h1>
    </main>
  );
}
