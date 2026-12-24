"use client";

import { useEffect, useRef, useState } from "react";
import type { VideoMedia } from "./types";

/**
 * Silent looping hero video. It starts only for visitors who have not asked
 * for reduced motion, and can always be paused.
 */
export function HeroVideo({ item }: { item: VideoMedia }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Browsers may refuse autoplay, for example in low-power mode. The poster stays.
    videoRef.current?.play().catch(() => undefined);
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  }

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sage">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        poster={item.poster}
        src={item.src}
        aria-label={item.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute right-4 bottom-4 min-h-12 rounded-full bg-cream px-5 font-semibold text-forest"
      >
        {playing ? "Pause video" : "Play video"}
      </button>
    </div>
  );
}
