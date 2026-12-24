import { afterEach, describe, expect, it, vi } from "vitest";
import { selectMedia } from "@/features/media/queries";
import type { ImageMedia } from "@/features/media/types";

async function loadQueries(env: Record<string, string>) {
  vi.resetModules();
  for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
  return import("./queries");
}

// Sample content, so these tests keep passing when real text is approved.
vi.mock("@/content/pages", () => ({
  pageBlocks: {
    mission: { status: "draft", heading: "Draft", body: ["Unapproved text"] },
    vision: { status: "draft", heading: "Empty", body: [] },
    about: { status: "published", heading: "Approved", body: ["Approved text"] },
  },
}));
vi.mock("@/content/policies", () => ({
  policies: [{ slug: "terms", title: "Terms", status: "draft", sections: [] }],
}));

afterEach(() => vi.unstubAllEnvs());

describe("draft content", () => {
  it("is hidden by default", async () => {
    const { getBlock, getPolicy } = await loadQueries({});
    expect(await getBlock("mission")).toBeNull();
    expect(await getPolicy("terms")).toBeNull();
    expect(await getBlock("about")).not.toBeNull();
  });

  it("can be switched on for internal review", async () => {
    const { getBlock, getPolicy } = await loadQueries({ SHOW_DRAFT_CONTENT: "true" });
    expect(await getBlock("mission")).not.toBeNull();
    expect(await getPolicy("terms")).not.toBeNull();
  });

  it("stays hidden on an indexable site, even if switched on", async () => {
    const { getBlock } = await loadQueries({
      SHOW_DRAFT_CONTENT: "true",
      SITE_INDEXABLE: "true",
    });
    expect(await getBlock("mission")).toBeNull();
  });

  it("never shows a block without text", async () => {
    const { getBlock } = await loadQueries({ SHOW_DRAFT_CONTENT: "true" });
    expect(await getBlock("vision")).toBeNull();
  });
});

describe("selectMedia", () => {
  it("returns only approved items for the slot", () => {
    const item: ImageMedia = {
      id: "one",
      kind: "image",
      slot: "home.about",
      category: "farm",
      status: "approved",
      alt: "Test",
      uploadedOn: "2027-01-01",
      src: "/test.jpg",
      width: 3,
      height: 2,
    };
    const items = [
      item,
      { ...item, id: "two", status: "pending" as const },
      { ...item, id: "three", slot: "farm.gallery" as const },
    ];
    expect(selectMedia(items, "home.about").map(({ id }) => id)).toEqual(["one"]);
  });
});
