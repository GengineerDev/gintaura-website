// Writes studio/seed.ndjson, used once to fill a new Sanity project.
import { writeFileSync } from "node:fs";
import { buildSeed } from "../src/features/cms/seed.ts";

const documents = buildSeed();
writeFileSync(
  new URL("../studio/seed.ndjson", import.meta.url),
  documents.map((document) => `${JSON.stringify(document)}\n`).join(""),
);
console.log(`Wrote ${documents.length} documents to studio/seed.ndjson`);
