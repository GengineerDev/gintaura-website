import { describe, expect, it } from "vitest";
import { readCode } from "./codes";

// 2 is worth 0, so its check letter is easy to work out by hand:
// "3" (worth 1) in place 1 gives 1, which is the letter "3".
const code = "GTA-3222-2223";

describe("readCode", () => {
  it("reads scans, web addresses and typed codes", () => {
    for (const text of [code, "gta 3222 2223", "32222223", " https://gintaura.com/p/GTA-3222-2223 "]) {
      expect(readCode(text), text).toBe(code);
    }
  });

  it("rejects typing mistakes, swapped letters and other codes", () => {
    for (const text of ["GTA-3222-2224", "GTA-2322-2223", "GTA-322-2223", "GTA-3222-222O", "https://example.com", ""]) {
      expect(readCode(text), text).toBeNull();
    }
  });
});
