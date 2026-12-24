import type { Product, ProductVariant } from "@/features/catalog/types";
import { isSocialUrl } from "@/features/content/social";
import type { BusinessDetails, ContentBlock, Faq } from "@/features/content/types";
import type { MediaItem, MediaSlot } from "@/features/media/types";
import type { CmsConfig } from "./config";

/** Sections are null when Sanity has nothing usable; built-in content is used. */
export type CmsContent = {
  business: Pick<BusinessDetails, "contact" | "social">;
  pageText: Record<string, ContentBlock>;
  faqs: Faq[];
  products: Product[] | null;
  media: MediaItem[];
};

type Fields = Record<string, unknown>;

const pageSlots: readonly MediaSlot[] = [
  "home.hero",
  "home.about",
  "home.farmVideo",
  "story.beginning",
  "story.farm",
  "farm.introduction",
  "farm.cultivation",
  "farm.gallery",
  "farm.video",
];

function fields(value: unknown): Fields {
  return typeof value === "object" && value !== null ? (value as Fields) : {};
}

function list(value: unknown): Fields[] {
  return Array.isArray(value) ? value.map(fields) : [];
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function optional(value: unknown): string | undefined {
  return text(value) || undefined;
}

/** Editors separate paragraphs with a blank line. */
function paragraphs(value: unknown): string[] {
  return text(value)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function status(visible: unknown) {
  return visible === true ? ("published" as const) : ("draft" as const);
}

function mapBusiness(value: Fields): CmsContent["business"] {
  const social = (platform: keyof BusinessDetails["social"]) => {
    const url = text(value[platform]);
    return isSocialUrl(platform, url) ? url : null;
  };
  const email = text(value.email);
  return {
    social: {
      facebook: social("facebook"),
      instagram: social("instagram"),
      tiktok: social("tiktok"),
    },
    contact: {
      phone: text(value.phone) || null,
      email: /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(email) ? email : null,
      address: text(value.address) || null,
    },
  };
}

function mapSizes(value: unknown): ProductVariant[] {
  return list(value).flatMap((size) => {
    const label = text(size.label);
    if (!label) return [];
    const id = text(size._key) || label;
    const { price } = size;
    return [
      {
        id,
        sku: id,
        label,
        quantity: optional(size.quantity),
        netWeight: optional(size.netWeight),
        packaging: optional(size.packaging),
        price:
          typeof price === "number" && Number.isFinite(price) && price > 0
            ? { amount: Math.round(price * 100), currency: "PHP" as const }
            : null,
        stock: null,
      },
    ];
  });
}

function mapProduct(value: Fields): Product | null {
  const name = text(value.name);
  const slug = text(value.slug);
  const shortDescription = text(value.shortDescription);
  if (!name || !shortDescription || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return null;

  const description = paragraphs(value.description);
  const ingredients = text(value.ingredients)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  // Details need both choices. With only one, the product stays Coming Soon.
  const detailsReady = value.status === "published" && value.detailsApproved === true;

  return {
    id: slug,
    slug,
    name,
    category: text(value.category),
    shortDescription,
    publicationStatus: detailsReady
      ? "published"
      : value.status === "published" || value.status === "comingSoon"
        ? "comingSoon"
        : "draft",
    availability:
      value.availability === "inStock" || value.availability === "outOfStock"
        ? value.availability
        : null,
    variants: mapSizes(value.sizes),
    ...(description.length > 0 && { description }),
    ...(ingredients.length > 0 && { ingredients }),
    directions: optional(value.directions),
    storage: optional(value.storage),
    precautions: optional(value.precautions),
    regulatoryInformation: optional(value.regulatoryInformation),
    shippingInformation: optional(value.shippingInformation),
  };
}

type MediaContext = {
  id: string;
  slot: MediaSlot;
  category: MediaItem["category"];
  kind: unknown;
  uploadedOn: string;
  /** Uploads must come from GINTAURA's own Sanity project. */
  uploads: { images: string; files: string };
};

function mapMedia(value: Fields, context: MediaContext): MediaItem | null {
  const { id, slot, category, kind, uploadedOn, uploads } = context;
  const picture = (source: unknown, maxWidth: number) => {
    const { url, width, height } = fields(source);
    const valid =
      text(url).startsWith(uploads.images) &&
      typeof width === "number" &&
      typeof height === "number";
    return valid ? { src: `${text(url)}?w=${maxWidth}&fit=max&q=85`, width, height } : null;
  };

  const alt = text(value.alt);
  if (!alt) return null;
  const base = {
    id,
    slot,
    category,
    status: "approved" as const,
    alt,
    caption: optional(value.caption),
    uploadedOn,
  };

  if (kind === "video") {
    const poster = picture(value.poster, 1600);
    const upload = text(value.videoFile);
    const link = text(value.videoUrl);
    const src = upload.startsWith(uploads.files)
      ? upload
      : /^https:\/\/[^\s"'<>]+$/.test(link)
        ? link
        : null;
    if (!poster || !src) return null;
    return {
      ...base,
      kind: "video",
      src,
      poster: poster.src,
      width: poster.width,
      height: poster.height,
      transcript: optional(value.transcript),
    };
  }

  const image = picture(value.image, 2400);
  if (!image) return null;
  return { ...base, ...image, kind: "image", mobileSrc: picture(value.mobileImage, 1200)?.src };
}

function compact<T>(items: (T | null)[]): T[] {
  return items.filter((item) => item !== null);
}

/**
 * Turns Sanity's reply into the site's own types. Incomplete entries are
 * skipped, so one mistake in the CMS cannot break a page. Returns null until
 * the starting content has been imported.
 */
export function mapCmsContent(reply: unknown, { projectId, dataset }: CmsConfig): CmsContent | null {
  const content = fields(reply);
  if (typeof content.business !== "object" || content.business === null) return null;

  const uploadedOn = (value: Fields) => text(value._createdAt).slice(0, 10);
  const uploads = {
    images: `https://cdn.sanity.io/images/${projectId}/${dataset}/`,
    files: `https://cdn.sanity.io/files/${projectId}/${dataset}/`,
  };

  const productEntries = list(content.products).flatMap((entry) => {
    const product = mapProduct(entry);
    return product ? [{ entry, product }] : [];
  });

  return {
    business: mapBusiness(fields(content.business)),
    pageText: Object.fromEntries(
      list(content.pageText).map((entry) => [
        text(entry._id).replace(/^pageText-/, ""),
        {
          status: status(entry.visible),
          heading: text(entry.heading),
          body: paragraphs(entry.body),
        },
      ]),
    ),
    faqs: list(content.faqs).flatMap((entry) => {
      const question = text(entry.question);
      return question
        ? [{ status: status(entry.visible), question, answer: text(entry.answer) }]
        : [];
    }),
    products: productEntries.length > 0 ? productEntries.map(({ product }) => product) : null,
    media: [
      ...compact(
        list(content.media).map((entry) => {
          const slot = pageSlots.find((name) => name === entry.slot);
          return slot
            ? mapMedia(entry, {
                id: text(entry._id),
                slot,
                category: "farm",
                kind: entry.kind,
                uploadedOn: uploadedOn(entry),
                uploads,
              })
            : null;
        }),
      ),
      ...productEntries.flatMap(({ entry, product }) =>
        compact(
          list(entry.gallery).map((item) =>
            mapMedia(item, {
              id: `${product.slug}-${text(item._key)}`,
              slot: `product.${product.slug}`,
              category: "product",
              kind: item._type === "productVideo" ? "video" : "image",
              uploadedOn: uploadedOn(entry),
                uploads,
            }),
          ),
        ),
      ),
    ],
  };
}
