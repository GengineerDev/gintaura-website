import type { Product } from "./types";

/**
 * The only way pages read product data. The source behind these functions
 * (local file, CMS or commerce platform) can change without touching pages.
 * Empty until the brand supplies real product information.
 */
const products: readonly Product[] = [];

export async function getProducts(): Promise<readonly Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((product) => product.slug === slug) ?? null;
}
