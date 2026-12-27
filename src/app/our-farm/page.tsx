import { BreadcrumbData } from "@/components/json-ld";
import { StorySection } from "@/components/story-section";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { getBlock } from "@/features/content/queries";
import { MediaFrame } from "@/features/media/media-frame";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Malunggay from San Pablo, Philippines",
  description:
    "The Pedeglorio family farm in San Pablo City, Laguna, Philippines, where the GINTAURA malunggay (moringa) story begins.",
  path: "/our-farm",
});

export default async function OurFarmPage() {
  const [
    introduction,
    origins,
    history,
    cultivation,
    production,
    partnerships,
    [introductionImage],
    [cultivationImage],
    gallery,
    [video],
  ] = await Promise.all([
    getBlock("farmIntroduction"),
    getBlock("farmOrigins"),
    getBlock("farmHistory"),
    getBlock("farmCultivation"),
    getBlock("farmProduction"),
    getBlock("farmPartnerships"),
    getMedia("farm.introduction"),
    getMedia("farm.cultivation"),
    getMedia("farm.gallery"),
    getMedia("farm.video"),
  ]);

  return (
    <>
      <BreadcrumbData trail={[{ name: "Our Farm", path: "/our-farm" }]} />
      <PageIntro title="Malunggay from San Pablo, Philippines">
        <p>
          Welcome to the Pedeglorio family farm, where we grow malunggay, also known as moringa.
        </p>
      </PageIntro>
      <StorySection block={introduction} media={introductionImage} eager />
      <StorySection block={origins} media={null} />
      <StorySection block={history} media={null} />
      <StorySection block={cultivation} media={cultivationImage} mediaFirst tinted />
      <StorySection block={production} media={null} />
      {gallery.length > 0 && (
        <section className="py-14 sm:py-20">
          <Container>
            <h2 className="mb-8">Around the farm</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <MediaFrame key={item.id} item={item} sizes="(min-width: 1024px) 360px, calc(100vw - 40px)" />
              ))}
            </div>
          </Container>
        </section>
      )}
      {video && (
        <section className="bg-botanical py-14 sm:py-20">
          <Container>
            <h2 className="mb-8">See the farm</h2>
            <MediaFrame item={video} ratio="video" />
          </Container>
        </section>
      )}
      <StorySection block={partnerships} media={null} />
      <Container className="py-16">
        <h2>See what we are preparing</h2>
        <div className="mt-7 flex flex-wrap gap-4">
          <ButtonLink href="/shop">Explore Our Products</ButtonLink>
          <ButtonLink href="/wholesale" variant="secondary">
            Wholesale Inquiries
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
