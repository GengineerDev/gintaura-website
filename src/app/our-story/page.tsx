import { BreadcrumbData } from "@/components/json-ld";
import { StorySection } from "@/components/story-section";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { commitments } from "@/content/pages";
import { getBlock } from "@/features/content/queries";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Story: A Philippine Moringa Brand",
  description:
    "GINTAURA is a new Philippine brand built around malunggay (moringa). Read how it began, what the name means and how we share product information.",
  path: "/our-story",
});

export default async function OurStoryPage() {
  const [beginning, approach, farm, name, mission, vision, [beginningImage], [farmImage]] =
    await Promise.all([
      getBlock("beginning"),
      getBlock("approach"),
      getBlock("storyFarm"),
      getBlock("name"),
      getBlock("mission"),
      getBlock("vision"),
      getMedia("story.beginning"),
      getMedia("story.farm"),
    ]);

  return (
    <>
      <BreadcrumbData trail={[{ name: "Our Story", path: "/our-story" }]} />
      <PageIntro title="Sharing Philippine malunggay with more people">
        <p>GINTAURA is a new Philippine brand, beginning with malunggay (moringa).</p>
      </PageIntro>
      <StorySection block={beginning} media={beginningImage} />
      <StorySection block={farm} media={farmImage} mediaFirst />
      <StorySection block={name} media={null} tinted />
      <StorySection block={approach} media={null} />
      <StorySection block={mission} media={null} />
      <StorySection block={vision} media={null} tinted />
      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="mb-8">Our Values</h2>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {commitments.map(({ title, text }) => (
              <div key={title} className="border-t-2 border-gold py-6">
                <dt className="font-serif text-2xl text-forest">{title}</dt>
                <dd className="mt-2">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-4">
            <ButtonLink href="/our-farm">Explore Our Farm</ButtonLink>
            <ButtonLink href="/shop" variant="secondary">
              Explore Our Products
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
