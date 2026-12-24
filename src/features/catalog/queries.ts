import { products } from "@/content/products";
import { toPublicProduct } from "./rules";
import type { Product } from "./types";

/**
 * The only way pages read product data. The source behind these functions
 * (local file, CMS or commerce platform) can change without touching pages.
 */
export async function getProducts(): Promise<readonly Product[]> {
  return products.flatMap((product) => toPublicProduct(product) ?? []);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return (await getProducts()).find((product) => product.slug === slug) ?? null;
}
