import Image from "next/image";
import { Sprig } from "@/components/botanical";
import { JsonLd } from "@/components/json-ld";
import { OrderingNotice, OrderSteps } from "@/components/order-steps";
import { SocialSection } from "@/components/social-section";
import { ButtonLink, Container, Paragraphs } from "@/components/ui";
import { brandAssets } from "@/config/brand-assets";
import { siteConfig } from "@/config/site";
import { commitments } from "@/content/pages";
import { ProductGrid } from "@/features/catalog/product-card";
import { getProducts } from "@/features/catalog/queries";
import { isPublished } from "@/features/catalog/rules";
import { getBlock, getBusiness, getSocialLinks } from "@/features/content/queries";
import { HeroVideo } from "@/features/media/hero-media";
import { MediaFrame } from "@/features/media/media-frame";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

async function HeroArtwork() {
  const [hero] = await getMedia("home.hero");
  if (hero?.kind === "video") return <HeroVideo item={hero} />;
  if (hero) {
    return (
      <>
        {hero.mobileSrc && (
          <div className="sm:hidden">
            <MediaFrame item={{ ...hero, src: hero.mobileSrc }} ratio="portrait" eager />
          </div>
        )}
        <div className={hero.mobileSrc ? "hidden sm:block" : undefined}>
          <MediaFrame item={hero} ratio="portrait" eager />
        </div>
      </>
    );
  }
  const { primaryStacked: logo, primaryStackedReversed: darkLogo } = brandAssets;
  return (
    <>
      <Image
        src={logo.src}
        width={logo.width}
        height={logo.height}
        alt={logo.alt}
        preload
        sizes="(min-width: 1024px) 460px, 300px"
        className="mx-auto h-auto w-[300px] lg:w-[460px] dark:hidden"
      />
      <Image
        src={darkLogo.src}
        width={logo.width}
        height={logo.height}
        alt={darkLogo.alt}
        sizes="(min-width: 1024px) 460px, 300px"
        className="mx-auto hidden h-auto w-[300px] lg:w-[460px] dark:block"
      />
    </>
  );
}

export default async function HomePage() {
  const [{ contact }, products, about, farm, wholesale, [aboutImage], [farmVideo], social] = await Promise.all([
    getBusiness(),
    getProducts(),
    getBlock("about"),
    getBlock("farmTeaser"),
    getBlock("wholesaleTeaser"),
    getMedia("home.about"),
    getMedia("home.farmVideo"),
    getSocialLinks(),
  ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${siteConfig.url}/#organization`,
              name: siteConfig.name,
              url: siteConfig.url,
              logo: `${siteConfig.url}${brandAssets.primaryStacked.src}`,
              description: siteConfig.description,
              ...(contact.email && { email: contact.email }),
              ...(social.length > 0 && { sameAs: social.map(({ url }) => url) }),
            },
            {
              "@type": "WebSite",
              "@id": `${siteConfig.url}/#website`,
              name: siteConfig.name,
              url: siteConfig.url,
              inLanguage: "en",
              publisher: { "@id": `${siteConfig.url}/#organization` },
            },
            // Confirmed by the owner. Schema.org has no property for owning a company,
            // so co-ownership is stated in the description.
            {
              "@type": "Person",
              "@id": `${siteConfig.url}/#david-genesis-pedeglorio`,
              name: "David Genesis Pedeglorio",
              jobTitle: "Vice President",
              description: "Vice President and co-owner of GINTAURA.",
              image: `${siteConfig.url}/images/farm/portrait-between-malunggay-rows.jpg`,
              worksFor: { "@id": `${siteConfig.url}/#organization` },
            },
          ],
        }}
      />

      <section className="relative overflow-hidden bg-linear-to-br from-cream via-ivory to-sage">
        {/* Runs along the bottom edge, clear of the logo. */}
        <Sprig className="absolute -bottom-[245px] -left-16 hidden h-auto w-[580px] max-w-none -scale-x-100 rotate-[29deg] lg:block" />
        <Container className="relative grid items-center gap-8 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-14">
          <div className="lg:pb-24">
            <p className="mb-4 text-lg font-semibold text-gold-ink">
              Philippine moringa (malunggay)
            </p>
            <h1>Nature’s Value, Everyday.</h1>
            <p className="mt-6 max-w-[42ch] text-xl">
              GINTAURA is a Philippine brand focused on malunggay, known internationally as
              moringa. We are preparing four products: powder, flakes, capsules and tea.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/shop">Explore Our Products</ButtonLink>
              <ButtonLink href="/wholesale" variant="secondary">
                Wholesale Inquiries
              </ButtonLink>
            </div>
          </div>
          <HeroArtwork />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2>Our First Four Products</h2>
          <p className="mt-4 mb-10 max-w-[58ch]">
            We are beginning with malunggay (moringa), in four everyday forms.
          </p>
          <ProductGrid products={products} />
        </Container>
      </section>

      {about && (
        <section className="bg-botanical py-16 sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <MediaFrame item={aboutImage} />
            <div>
              <h2 className="mb-6">{about.heading}</h2>
              <Paragraphs body={about.body} />
              <ButtonLink href="/our-story" className="mt-8">
                Discover Our Story
              </ButtonLink>
            </div>
          </Container>
        </section>
      )}

      {farm && (
        <section className="py-16 sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <div className="lg:order-last">
              <MediaFrame item={farmVideo} ratio="video" flip />
            </div>
            <div>
              <h2 className="mb-6">{farm.heading}</h2>
              <Paragraphs body={farm.body} />
              <ButtonLink href="/our-farm" className="mt-8">
                Explore Our Farm
              </ButtonLink>
            </div>
          </Container>
        </section>
      )}

      {wholesale && (
        <section className="border-t border-forest/15 py-16 sm:py-24">
          <Container className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
            <h2>{wholesale.heading}</h2>
            <div>
              <Paragraphs body={wholesale.body} />
              <ButtonLink href="/wholesale" className="mt-8">
                Wholesale Inquiries
              </ButtonLink>
            </div>
          </Container>
        </section>
      )}

      <section className="on-forest bg-forest py-16 text-cream sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <h2 className="text-cream">Why GINTAURA?</h2>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {commitments.map(({ title, text }) => (
              <div key={title} className="border-t border-gold py-6">
                <dt className="font-serif text-2xl">{title}</dt>
                <dd className="mt-2 text-sage">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h2 className="mb-10 max-w-[22ch]">
            Your GINTAURA Products, Just a Few Steps Away
          </h2>
          <OrderSteps />
          {!products.some(isPublished) && (
            <div className="mt-10">
              <OrderingNotice />
            </div>
          )}
        </Container>
      </section>

      <section className="relative overflow-hidden bg-botanical py-16 sm:py-24">
        <Sprig className="absolute -right-16 -bottom-28 hidden h-auto w-[480px] max-w-none md:block" />
        <Container className="relative">
          <SocialSection />
        </Container>
      </section>
    </>
  );
}
