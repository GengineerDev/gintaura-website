/** Must match app.new_code() in the database. No 0, O, 1, I or L. */
const letters = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/**
 * Finds a package code in a scan or in typed text, such as a full web address,
 * "gta 7k4m 9qx2" or "7K4M9QX2". Returns null if it is not one of our codes.
 */
export function readCode(input: string): string | null {
  const text = input.trim().toUpperCase().split("/").at(-1) ?? "";
  const characters = text.replace(/[\s-]/g, "").replace(/^GTA(?=.{8}$)/, "");
  if (!/^[2-9A-HJKMNP-Z]{8}$/.test(characters)) return null;
  const values = [...characters].map((letter) => letters.indexOf(letter));
  const check = values.slice(0, 7).reduce((sum, value, index) => sum + value * (index + 1), 0);
  if (check % 31 !== values[7]) return null;
  return `GTA-${characters.slice(0, 4)}-${characters.slice(4)}`;
}
