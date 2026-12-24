import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { mediaItems } from "@/content/media";
import { products } from "@/content/products";

const publicFile = (path: string) =>
  fileURLToPath(new URL(`../../../public${path}`, import.meta.url));

/** Catches mistakes in `src/content/media.ts` before they reach the site. */
describe("media list", () => {
  it("has a unique id for every item", () => {
    const ids = mediaItems.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("describes every item and uses real files", () => {
    for (const item of mediaItems) {
      expect(item.alt.trim(), `${item.id}: alt text`).not.toBe("");
      expect(item.uploadedOn, `${item.id}: date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      const files =
        item.kind === "image" ? [item.src, item.mobileSrc] : [item.poster, item.captions];
      for (const file of files) {
        if (file) expect(existsSync(publicFile(file)), `${item.id}: ${file}`).toBe(true);
      }
      if (item.kind === "video") {
        expect(item.src, `${item.id}: host the video outside Git`).toMatch(/^https:\/\//);
      }
    }
  });

  it("assigns product media to products that exist", () => {
    const slots = new Set(products.map(({ slug }) => `product.${slug}`));
    for (const { id, slot } of mediaItems) {
      if (slot.startsWith("product.")) expect(slots.has(slot), id).toBe(true);
    }
  });
});
