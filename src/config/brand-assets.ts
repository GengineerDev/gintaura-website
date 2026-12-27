/**
 * Approved GINTAURA logo files. Components must use these entries and never
 * hardcode a path. The originals must not be edited, cropped or recoloured.
 */
const KIT = "/images/brand/GINTAURA-Logo-Kit";

export type BrandAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export const brandAssets = {
  /** Desktop header. */
  horizontal: {
    src: `${KIT}/07-Transparent/horizontal/gintaura-horizontal-transparent-1024.png`,
    width: 1024,
    height: 411,
    alt: "GINTAURA",
  },
  /** Desktop header, dark theme. */
  horizontalReversed: {
    src: `${KIT}/06-Reversed/gintaura-horizontal-reversed-transparent.png`,
    width: 2048,
    height: 822,
    alt: "GINTAURA",
  },
  /** Mobile header. */
  horizontalCompact: {
    src: `${KIT}/07-Transparent/horizontal-compact/gintaura-horizontal-compact-transparent-1024.png`,
    width: 1024,
    height: 197,
    alt: "GINTAURA",
  },
  /** Homepage brand introduction. */
  primaryStacked: {
    src: `${KIT}/07-Transparent/primary-stacked/gintaura-primary-stacked-transparent-1024.png`,
    width: 1024,
    height: 1080,
    alt: "GINTAURA logo: a golden crystalline seed above two crystalline leaves",
  },
  /** Homepage brand introduction, dark theme. */
  primaryStackedReversed: {
    src: `${KIT}/06-Reversed/gintaura-primary-stacked-reversed-transparent.png`,
    width: 2048,
    height: 2160,
    alt: "GINTAURA logo: a golden crystalline seed above two crystalline leaves",
  },
  /** Footers on light backgrounds. */
  wordmark: {
    src: `${KIT}/07-Transparent/wordmark/gintaura-wordmark-transparent-1024.png`,
    width: 1024,
    height: 197,
    alt: "GINTAURA",
  },
  /** Dark backgrounds: every footer, and the mobile header in the dark theme. */
  wordmarkReversed: {
    src: `${KIT}/06-Reversed/gintaura-wordmark-reversed-transparent.png`,
    width: 2048,
    height: 393,
    alt: "GINTAURA",
  },
  /** Small interface elements and the favicon source. */
  iconFlat: {
    src: `${KIT}/08-Simplified-Flat/gintaura-icon-flat.svg`,
    width: 2048,
    height: 2048,
    alt: "",
  },
} as const satisfies Record<string, BrandAsset>;

/** Decorative drawing only. It does not depict the actual farm. */
export const botanicalSprig = "/images/botanical/malunggay-sprig.svg";
