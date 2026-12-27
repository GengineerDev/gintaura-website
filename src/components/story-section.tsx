import type { ContentBlock } from "@/features/content/types";
import { MediaFrame } from "@/features/media/media-frame";
import type { MediaItem } from "@/features/media/types";
import { Container, DraftMark, Paragraphs } from "./ui";

type StorySectionProps = {
  block: ContentBlock | null;
  /** Pass null for a text-only section. Undefined shows the illustration. */
  media: MediaItem | null | undefined;
  mediaFirst?: boolean;
  tinted?: boolean;
  /** For the first section on a page, so its photo loads straight away. */
  eager?: boolean;
};

/** One heading with text, beside an image. Hidden when the block is. */
export function StorySection({ block, media, mediaFirst, tinted, eager }: StorySectionProps) {
  if (!block) return null;
  return (
    <section className={`py-14 sm:py-20 ${tinted ? "bg-botanical" : ""}`}>
      <Container
        className={media === null ? "" : "grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}
      >
        <div className={mediaFirst ? "lg:order-last" : undefined}>
          <DraftMark status={block.status} />
          <h2 className="mb-6">{block.heading}</h2>
          <Paragraphs body={block.body} />
        </div>
        {media !== null && <MediaFrame item={media} flip={!mediaFirst} eager={eager} />}
      </Container>
    </section>
  );
}
