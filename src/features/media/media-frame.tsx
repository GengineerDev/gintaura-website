import Image from "next/image";
import { Sprig } from "@/components/botanical";
import { brandAssets } from "@/config/brand-assets";
import type { MediaItem } from "./types";

const ratios = {
  landscape: "aspect-[3/2]",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  video: "aspect-video",
};

type MediaFrameProps = {
  /** When missing, a branded illustration keeps the same space. */
  item?: MediaItem;
  ratio?: keyof typeof ratios;
  sizes?: string;
  /** Mirrors the illustration, so neighbouring placeholders differ. */
  flip?: boolean;
  /** Loads straight away. Use only for the main image at the top of a page. */
  eager?: boolean;
};

export function MediaFrame({
  item,
  ratio = "landscape",
  sizes = "(min-width: 1024px) 560px, calc(100vw - 40px)",
  flip = false,
  eager = false,
}: MediaFrameProps) {
  if (!item) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-linear-to-br from-botanical to-sage ${ratios[ratio]}`}
      >
        <Sprig
          className={`absolute -bottom-[14%] h-auto max-w-none ${
            ratio === "landscape" || ratio === "video" ? "w-[68%]" : "w-[92%]"
          } ${flip ? "-left-[8%] -scale-x-100" : "-right-[8%]"}`}
        />
        <Image
          src={brandAssets.iconFlat.src}
          width={88}
          height={88}
          alt=""
          unoptimized
          className={`absolute top-[8%] h-auto w-[17%] max-w-22 ${flip ? "right-[7%]" : "left-[7%]"}`}
        />
      </div>
    );
  }

  return (
    <figure>
      <div className={`relative overflow-hidden rounded-2xl bg-sage ${ratios[ratio]}`}>
        {item.kind === "video" ? (
          <video
            controls
            playsInline
            preload="none"
            poster={item.poster}
            aria-label={item.alt}
            className="size-full bg-forest-deep object-contain"
          >
            <source src={item.src} type="video/mp4" />
            {item.captions && (
              <track kind="captions" src={item.captions} srcLang="en" label="English" default />
            )}
          </video>
        ) : (
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes={sizes}
            quality={50}
            preload={eager}
            className="object-cover"
          />
        )}
      </div>
      {item.caption && (
        <figcaption className="mt-3 text-base leading-snug whitespace-pre-line first-line:font-semibold first-line:text-forest">
          {item.caption}
        </figcaption>
      )}
      {item.kind === "video" && item.transcript && (
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-forest">
            Read the video transcript
          </summary>
          <p className="mt-2 whitespace-pre-line">{item.transcript}</p>
        </details>
      )}
    </figure>
  );
}
