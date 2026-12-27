import type { ImageMedia, MediaItem, VideoMedia } from "@/features/media/types";

const farmPhoto = (
  id: string,
  slot: ImageMedia["slot"],
  alt: string,
  [width, height]: [number, number],
  caption?: string,
): ImageMedia => ({
  id,
  kind: "image",
  slot,
  category: "farm",
  status: "approved",
  alt,
  caption,
  uploadedOn: "2026-12-27",
  src: `/images/farm/${id}.jpg`,
  width,
  height,
});

const productPhoto = (product: string, id: string, alt: string): ImageMedia => ({
  id,
  kind: "image",
  slot: `product.${product}`,
  category: "product",
  status: "approved",
  alt,
  uploadedOn: "2026-12-27",
  src: `/images/products/${product}/${id}.jpg`,
  width: 1200,
  height: 1200,
});

/** Shown on two pages. The file itself is kept in GINTAURA's Sanity storage. */
const farmVideo = (id: string, slot: VideoMedia["slot"]): VideoMedia => ({
  id,
  kind: "video",
  slot,
  category: "farm",
  status: "approved",
  alt: "Video of the malunggay trees at the San Pablo farm, followed by malunggay powder and capsules.",
  uploadedOn: "2026-12-27",
  src: "https://cdn.sanity.io/files/fllgm1o9/production/4d9eb2f51cfd9b7182f5db821683f8083c84c3e9.mp4",
  poster: "/video-posters/plantation-to-product.jpg",
  width: 1920,
  height: 1080,
  transcript: [
    "The video has music and no speech. It lasts one minute.",
    "Our Malunggay Plantation, San Pablo City, Philippines: trees and coconut palms under a grey sky. Then rows of malunggay, close views of green leaves, light through the branches, the farm path, mature trees with fresh branches, and new growth.",
    "Malunggay Leaves, Malunggay Powder and Malunggay Capsules: a close view of each.",
    "It ends with the GINTAURA logo and the words: Nature’s Value, Everyday. Malunggay Capsules, Powder, Flakes, Tea. gintaura.com.",
  ].join("\n\n"),
});

/**
 * Official photos and videos, first shown first.
 * See docs/MEDIA_GUIDE.md for how to add, replace and approve an item.
 */
export const mediaItems: readonly MediaItem[] = [
  farmPhoto(
    "portrait-between-malunggay-rows",
    "home.hero",
    "David Genesis Pedeglorio, GINTAURA Vice President and co-owner, standing with arms crossed between rows of malunggay trees in San Pablo City, Philippines.",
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
    "David Genesis Pedeglorio smiling on a grassy path beside leafy malunggay trees at the family’s farm.",
    [2400, 1600],
    "David Genesis Pedeglorio\nVice President & Co-owner, GINTAURA",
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
  farmVideo("home-plantation-video", "home.farmVideo"),
  farmVideo("farm-plantation-video", "farm.video"),
  // Temporary until new product photos arrive, due on 29 December 2026.
  productPhoto("malunggay-capsules", "green-capsules", "Green malunggay capsules, seen close up."),
  productPhoto("malunggay-powder", "powder-in-bowl", "Fine green malunggay powder in a white bowl."),
  productPhoto("malunggay-flakes", "flakes-in-bag", "Dried green malunggay flakes in clear bags."),
];
