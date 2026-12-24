import { evaluate, parse } from "groq-js";
import { describe, expect, it } from "vitest";
import { business } from "@/content/business";
import { faqs } from "@/content/faqs";
import { pageBlocks } from "@/content/pages";
import { products } from "@/content/products";
import { toPublicProduct } from "@/features/catalog/rules";
import { isSocialUrl } from "@/features/content/social";
import {
  findBlockedClaim,
  findMedicalWord,
  mediaSlots,
} from "../../../studio/constants";
import { resolveCmsConfig } from "./config";
import { mapCmsContent } from "./map-content";
import { contentQuery } from "./query";
import { buildSeed } from "./seed";

const config = { projectId: "abc12345", dataset: "production" };
const cdn = "https://cdn.sanity.io/images/abc12345/production";

/** Runs the website's real query as an anonymous visitor, who cannot see drafts. */
async function load(documents: Record<string, unknown>[]) {
  const dataset = documents.filter(({ _id }) => !String(_id).startsWith("drafts."));
  const reply = await (await evaluate(parse(contentQuery), { dataset })).get();
  return mapCmsContent(reply, config);
}

const seedWith = (id: string, changes: Record<string, unknown>) =>
  buildSeed().map((document) => (document._id === id ? { ...document, ...changes } : document));

const photo = {
  _id: "image-1",
  _type: "sanity.imageAsset",
  url: `${cdn}/photo-2400x1600.jpg`,
  metadata: { dimensions: { width: 2400, height: 1600 } },
};
const ref = (id: string) => ({ asset: { _type: "reference", _ref: id } });

describe("the imported starting content", () => {
  it("keeps unapproved text in drafts", () => {
    const hidden = buildSeed().filter(({ visible }) => visible === false);
    const drafts = buildSeed().filter(({ _id }) => String(_id).startsWith("drafts."));
    expect(drafts).toEqual(hidden);
  });

  it("matches the approved built-in content exactly", async () => {
    const content = await load(buildSeed());
    expect(content?.business).toEqual({ contact: business.contact, social: business.social });
    expect(content?.pageText).toEqual(
      Object.fromEntries(
        Object.entries(pageBlocks).filter(([, { status }]) => status === "published"),
      ),
    );
    expect(content?.faqs).toEqual(faqs.filter(({ status }) => status === "published"));
    expect(content?.products?.map(toPublicProduct)).toEqual(products.map(toPublicProduct));
    expect(content?.media).toEqual([]);
  });
});

describe("mapCmsContent", () => {
  it("uses built-in content until the import is done", async () => {
    expect(await load([])).toBeNull();
    expect(mapCmsContent(undefined, config)).toBeNull();
  });

  it("keeps a product at Coming Soon without the approval tick", async () => {
    const id = "product-malunggay-tea";
    const details = { status: "published", sizes: [{ _key: "a", label: "Box", price: 149.5 }] };
    const find = async (changes: object) =>
      (await load(seedWith(id, { ...details, ...changes })))?.products?.find(
        ({ slug }) => slug === "malunggay-tea",
      );

    const unapproved = await find({});
    expect(unapproved?.publicationStatus).toBe("comingSoon");
    expect(JSON.stringify(toPublicProduct(unapproved!))).not.toContain("Box");

    const approved = await find({ detailsApproved: true });
    expect(approved?.publicationStatus).toBe("published");
    expect(approved?.variants[0].price).toEqual({ amount: 14950, currency: "PHP" });
  });

  it("drops social links that do not belong to the platform", async () => {
    const content = await load(
      seedWith("businessDetails", {
        facebook: "https://example.com/gintaura",
        instagram: "javascript:alert(1)",
        tiktok: "https://www.tiktok.com/@gintaura.ph",
      }),
    );
    expect(content?.business.social).toEqual({
      facebook: null,
      instagram: null,
      tiktok: "https://www.tiktok.com/@gintaura.ph",
    });
  });

  it("shows complete media and skips anything incomplete or foreign", async () => {
    const item = { _type: "pageMedia", _createdAt: "2027-01-05T00:00:00Z", kind: "photo", alt: "Trees", order: 1 };
    const content = await load([
      ...buildSeed(),
      photo,
      { ...photo, _id: "image-2", url: "https://cdn.sanity.io/images/other/production/x.jpg" },
      { ...item, _id: "good", slot: "farm.gallery", image: ref("image-1") },
      { ...item, _id: "foreign", slot: "farm.gallery", image: ref("image-2") },
      { ...item, _id: "no-alt", alt: "", slot: "farm.gallery", image: ref("image-1") },
      { ...item, _id: "bad-slot", slot: "checkout", image: ref("image-1") },
      { ...item, _id: "no-poster", slot: "farm.video", kind: "video", videoUrl: "https://v.example/a.mp4" },
      { ...item, _id: "video", slot: "farm.video", kind: "video", videoUrl: "https://v.example/a.mp4", poster: ref("image-1") },
    ]);
    expect(content?.media.map(({ id }) => id)).toEqual(["good", "video"]);
    expect(content?.media[0]).toMatchObject({ width: 2400, height: 1600, uploadedOn: "2027-01-05" });
  });

  it("survives malformed entries", () => {
    const content = mapCmsContent(
      { business: {}, pageText: [null, 3], faqs: "no", products: [{ name: 5 }], media: [{}] },
      config,
    );
    expect(content).toMatchObject({ faqs: [], products: null, media: [] });
  });
});

describe("editor limits", () => {
  it("never asks Sanity for policies, tracking, the contact form or ordering", () => {
    expect(contentQuery).not.toMatch(/polic|pixel|analytics|contactForm|resend|checkout|order[A-Z]/i);
  });

  it("offers editors the same media places the website supports", async () => {
    const media = mediaSlots.map(({ value }) => ({
      _id: value,
      _type: "pageMedia",
      slot: value,
      kind: "photo",
      alt: "Test",
      image: ref("image-1"),
    }));
    const content = await load([...buildSeed(), photo, ...media]);
    expect(content?.media).toHaveLength(mediaSlots.length);
  });

  it("recognises claims that need evidence", () => {
    for (const claim of ["FDA-approved", "Certified Organic", "chemical free", "Clinically proven"]) {
      expect(findBlockedClaim(`Our ${claim} tea`), claim).not.toBeNull();
    }
    expect(findMedicalWord("Helps prevent diabetes")).not.toBeNull();
    const siteText = [
      ...Object.values(pageBlocks).flatMap(({ heading, body }) => [heading, ...body]),
      ...faqs.flatMap(({ question, answer }) => [question, answer]),
    ].join(" ");
    expect(findBlockedClaim(siteText)).toBeNull();
    expect(findMedicalWord(siteText)).toBeNull();
  });
});

describe("settings", () => {
  it("needs a valid project ID", () => {
    expect(resolveCmsConfig({})).toBeNull();
    expect(resolveCmsConfig({ SANITY_PROJECT_ID: "bad.host/" })).toBeNull();
    expect(resolveCmsConfig({ SANITY_PROJECT_ID: "abc12345" })).toEqual(config);
  });

  it("accepts the official social pages only on their own websites", () => {
    expect(isSocialUrl("facebook", business.social.facebook!)).toBe(true);
    expect(isSocialUrl("instagram", business.social.instagram!)).toBe(true);
    expect(isSocialUrl("facebook", "https://facebook.com.example.com/x")).toBe(false);
    expect(isSocialUrl("facebook", "https://www.facebook.com/")).toBe(false);
  });
});
