import { mediaItems } from "@/content/media";
import type { MediaItem, MediaSlot } from "./types";

export function selectMedia(
  items: readonly MediaItem[],
  slot: MediaSlot,
): MediaItem[] {
  return items.filter((item) => item.slot === slot && item.status === "approved");
}

export async function getMedia(slot: MediaSlot): Promise<MediaItem[]> {
  return selectMedia(mediaItems, slot);
}
