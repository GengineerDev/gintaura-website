import { describe, expect, it } from "vitest";
import { faqs } from "./faqs";
import { pageBlocks } from "./pages";
import { policies } from "./policies";
import { products } from "./products";

const publicCopy = [
  ...Object.values(pageBlocks)
    .filter(({ status }) => status === "published")
    .flatMap(({ heading, body }) => [heading, ...body]),
  ...faqs
    .filter(({ status }) => status === "published")
    .flatMap(({ question, answer }) => [question, answer]),
  ...products.flatMap(({ name, shortDescription }) => [name, shortDescription]),
].join("\n");

describe("published copy", () => {
  it("leaves out facts that still need evidence", () => {
    // Remove a term only when its document is on file and the owner approves it.
    expect(publicCopy).not.toMatch(
      /hectare|\btons?\b|\d+ ?mg\b|shelf life|bagong pook|seven years|GMP|export[- ]ready|ships? worldwide|minimum order|₱|\bPHP\b|\bUSD\b/i,
    );
  });

  it("never publishes a policy with blanks still to fill in", () => {
    for (const { slug, sections, effectiveOn } of policies.filter(({ status }) => status === "published")) {
      expect(sections.flatMap(({ body }) => body).join(" "), slug).not.toMatch(/\[[^\]]+\]/);
      expect(effectiveOn, `${slug}: effective date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("uses both names of the plant on every product", () => {
    for (const { name } of products) expect(name).toMatch(/Malunggay \(Moringa\)/);
  });
});
