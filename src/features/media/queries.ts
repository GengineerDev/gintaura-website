import { mediaItems } from "@/content/media";
import { getCmsContent } from "@/features/cms/client";
import type { MediaItem, MediaSlot } from "./types";

export function selectMedia(
  items: readonly MediaItem[],
  slot: MediaSlot,
): MediaItem[] {
  return items.filter((item) => item.slot === slot && item.status === "approved");
}

export async function getMedia(slot: MediaSlot): Promise<MediaItem[]> {
  return selectMedia((await getCmsContent())?.media ?? mediaItems, slot);
}
