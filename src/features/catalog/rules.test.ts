import { describe, expect, it } from "vitest";
import { products } from "@/content/products";
import { formatMoney, lowestPrice, statusLabel, toPublicProduct } from "./rules";
import type { Product } from "./types";

const complete: Product = {
  id: "test",
  slug: "test",
  name: "Test product",
  category: "Test",
  shortDescription: "For tests only.",
  publicationStatus: "published",
  availability: "inStock",
  ingredients: ["Unapproved ingredient"],
  variants: [
    { id: "a", sku: "A", label: "Large", price: { amount: 25050, currency: "PHP" }, stock: 3 },
    { id: "b", sku: "B", label: "Small", price: { amount: 9900, currency: "PHP" }, stock: 3 },
    { id: "c", sku: "C", label: "Unpriced", price: null, stock: null },
  ],
};

describe("toPublicProduct", () => {
  it("hides drafts", () => {
    expect(toPublicProduct({ ...complete, publicationStatus: "draft" })).toBeNull();
  });

  it("removes unapproved details from Coming Soon products", () => {
    const result = toPublicProduct({ ...complete, publicationStatus: "comingSoon" });
    expect(result?.variants).toEqual([]);
    expect(result?.availability).toBeNull();
    expect(JSON.stringify(result)).not.toContain("Unapproved ingredient");
    expect(statusLabel(result!)).toBe("Coming Soon");
  });

  it("keeps details of published products", () => {
    expect(toPublicProduct(complete)).toEqual(complete);
  });
});

describe("prices", () => {
  it("uses the lowest confirmed price and formats centavos as pesos", () => {
    expect(formatMoney(lowestPrice(complete)!)).toBe("₱99.00");
  });

  it("returns null when no price is confirmed", () => {
    expect(lowestPrice({ ...complete, variants: [complete.variants[2]] })).toBeNull();
  });
});

describe("the catalog", () => {
  it("includes the four malunggay products, each with its own address", () => {
    const slugs = products.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toEqual(
      expect.arrayContaining([
        "malunggay-capsules",
        "malunggay-powder",
        "malunggay-flakes",
        "malunggay-tea",
      ]),
    );
  });
});
