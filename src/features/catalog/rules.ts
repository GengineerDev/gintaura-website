import type { Money, Product } from "./types";

/**
 * What the public may see. Details entered early for a Coming Soon product are
 * removed here, before they can reach a page.
 */
export function toPublicProduct(product: Product): Product | null {
  if (product.publicationStatus === "draft") return null;
  if (product.publicationStatus === "published") return product;
  const { id, slug, name, category, shortDescription, publicationStatus } = product;
  return {
    id,
    slug,
    name,
    category,
    shortDescription,
    publicationStatus,
    availability: null,
    variants: [],
  };
}

export function isPublished(product: Product): boolean {
  return product.publicationStatus === "published";
}

export function lowestPrice(product: Product): Money | null {
  const prices = product.variants.flatMap(({ price }) => (price ? [price] : []));
  return prices.length > 0
    ? prices.reduce((low, price) => (price.amount < low.amount ? price : low))
    : null;
}

export function formatMoney({ amount, currency }: Money): string {
  return new Intl.NumberFormat("en-PH", { style: "currency", currency }).format(
    amount / 100,
  );
}

export function statusLabel(product: Product): string {
  if (!isPublished(product)) return "Coming Soon";
  if (product.availability === "inStock") return "Available";
  if (product.availability === "outOfStock") return "Out of stock";
  return "Availability to be confirmed";
}
