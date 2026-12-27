import type { ImageMedia, MediaItem } from "@/features/media/types";

const farmPhoto = (
  id: string,
  slot: ImageMedia["slot"],
  alt: string,
  [width, height]: [number, number],
): ImageMedia => ({
  id,
  kind: "image",
  slot,
  category: "farm",
  status: "approved",
  alt,
  uploadedOn: "2026-12-27",
  src: `/images/farm/${id}.jpg`,
  width,
  height,
});

/**
 * Official photos and videos, first shown first.
 * See docs/MEDIA_GUIDE.md for how to add, replace and approve an item.
 */
export const mediaItems: readonly MediaItem[] = [
  farmPhoto(
    "portrait-between-malunggay-rows",
    "home.hero",
    "A smiling GINTAURA representative with arms crossed, standing between rows of malunggay trees.",
    [1600, 2000],
  ),
  farmPhoto(
    "young-malunggay-leaves",
    "home.about",
    "Bright green leaves on a young malunggay tree, with taller malunggay trees behind it.",
    [2400, 1600],
  ),
  farmPhoto(
    "portrait-by-malunggay-trees",
    "story.beginning",
    "A smiling GINTAURA representative standing on a grassy path beside leafy malunggay trees.",
    [2400, 1600],
  ),
  farmPhoto(
    "malunggay-trees",
    "farm.introduction",
    "Malunggay trees growing among grass at the San Pablo farm, with coconut palms in the distance.",
    [2400, 1600],
  ),
  farmPhoto(
    "pruned-malunggay-trees",
    "farm.cultivation",
    "Malunggay trees with fresh leaves growing from thick, cut-back trunks.",
    [1980, 1320],
  ),
  farmPhoto(
    "path-beside-malunggay",
    "farm.gallery",
    "A green path running between malunggay trees and a wire fence.",
    [2400, 1600],
  ),
  farmPhoto(
    "leafy-malunggay-tree",
    "farm.gallery",
    "A leafy young malunggay tree in the sunshine.",
    [2400, 1600],
  ),
  // Temporary. Replace with the product photo due on 29 December 2026.
  {
    id: "flakes-in-bag",
    kind: "image",
    slot: "product.malunggay-flakes",
    category: "product",
    status: "approved",
    alt: "Dried green malunggay flakes in clear bags.",
    uploadedOn: "2026-12-27",
    src: "/images/products/malunggay-flakes/flakes-in-bag.jpg",
    width: 1200,
    height: 1200,
  },
];
