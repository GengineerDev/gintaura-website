import { expect, it } from "vitest";
import { toCsv } from "./csv";

it("quotes special characters and disarms formulas", () => {
  expect(toCsv(["Reason", "Count"], [['Torn, "wet"', 2], ["=HYPERLINK(1)", null]])).toBe(
    "\uFEFFReason,Count\r\n\"Torn, \"\"wet\"\"\",2\r\n'=HYPERLINK(1),\r\n",
  );
});
