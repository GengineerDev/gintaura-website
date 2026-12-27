/** Places on the site that can hold media. Product galleries use the slug. */
export type MediaSlot =
  | "home.hero"
  | "home.about"
  | "home.farmVideo"
  | "story.beginning"
  | "story.farm"
  | "farm.introduction"
  | "farm.cultivation"
  | "farm.gallery"
  | "farm.video"
  | `product.${string}`;

type MediaBase = {
  id: string;
  slot: MediaSlot;
  category: "farm" | "product" | "brand" | "marketing";
  /** Only "approved" items appear on the site. */
  status: "pending" | "approved";
  alt: string;
  /** May have two lines: a name, then a role. */
  caption?: string;
  /** YYYY-MM-DD */
  uploadedOn: string;
  width: number;
  height: number;
};

export type ImageMedia = MediaBase & {
  kind: "image";
  src: string;
  /** Optional portrait crop for phones, used by the homepage hero. */
  mobileSrc?: string;
};

export type VideoMedia = MediaBase & {
  kind: "video";
  /** MP4 address from a video or file host, not a file in Git. */
  src: string;
  poster: string;
  /** WebVTT file in `public/`. */
  captions?: string;
  transcript?: string;
};

export type MediaItem = ImageMedia | VideoMedia;
