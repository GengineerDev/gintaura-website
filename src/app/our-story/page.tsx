import { StorySection } from "@/components/story-section";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { commitments } from "@/content/pages";
import { getBlock } from "@/features/content/queries";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Story",
  description:
    "How GINTAURA, a Filipino natural-products brand, grew from a family agricultural operation in San Pablo, Laguna.",
  path: "/our-story",
});

export default async function OurStoryPage() {
  const [beginning, farm, name, mission, vision, [beginningImage], [farmImage]] =
    await Promise.all([
      getBlock("beginning"),
      getBlock("storyFarm"),
      getBlock("name"),
      getBlock("mission"),
      getBlock("vision"),
      getMedia("story.beginning"),
      getMedia("story.farm"),
    ]);

  return (
    <>
      <PageIntro title="From a family farm to Filipino homes">
        <p>GINTAURA is a new brand with its roots in San Pablo, Laguna.</p>
      </PageIntro>
      <StorySection block={beginning} media={beginningImage} />
      <StorySection block={farm} media={farmImage} mediaFirst />
      <StorySection block={name} media={null} tinted />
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
          <ButtonLink href="/our-farm" className="mt-8">
            Explore Our Farm
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}
