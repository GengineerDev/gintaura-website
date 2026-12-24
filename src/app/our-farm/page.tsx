import { StorySection } from "@/components/story-section";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { getBlock } from "@/features/content/queries";
import { MediaFrame } from "@/features/media/media-frame";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Farm",
  description:
    "Meet the family agricultural operation in San Pablo, Laguna, where the GINTAURA story begins.",
  path: "/our-farm",
});

export default async function OurFarmPage() {
  const [
    introduction,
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
      <PageIntro title="Where our journey begins">
        <p>San Pablo, Laguna is home to the family farm behind GINTAURA.</p>
      </PageIntro>
      <StorySection block={introduction} media={introductionImage} />
      <StorySection block={history} media={null} />
      <StorySection block={cultivation} media={cultivationImage} mediaFirst tinted />
      <StorySection block={production} media={null} />
      {gallery.length > 0 && (
        <section className="py-14 sm:py-20">
          <Container>
            <h2 className="mb-8">Around the farm</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <MediaFrame key={item.id} item={item} sizes="(min-width: 1024px) 360px, 100vw" />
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
        <ButtonLink href="/shop" className="mt-7">
          Explore Our Products
        </ButtonLink>
      </Container>
    </>
  );
}
