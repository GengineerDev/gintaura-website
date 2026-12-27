import { describe, expect, it } from "vitest";
import { isRateLimited } from "./rate-limit";
import { resolveEmailSettings } from "./settings";
import { normalizeMobile, validateInquiry } from "./validation";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

const valid = { name: "Maria Santos", email: "maria@example.com", message: "Hello", consent: "yes" };

describe("validateInquiry", () => {
  it("accepts an email address or a mobile number", () => {
    expect(validateInquiry(form(valid)).errors).toEqual({});
    expect(
      validateInquiry(form({ ...valid, email: "", mobile: "0917 123 4567" })).errors,
    ).toEqual({});
  });
  it("explains what is missing", () => {
    expect(Object.keys(validateInquiry(form({})).errors).sort()).toEqual([
      "consent",
      "email",
      "message",
      "name",
    ]);
  });
  it("rejects bad addresses, long text and line breaks in the name", () => {
    expect(validateInquiry(form({ ...valid, email: "maria@" })).errors.email).toBeDefined();
    expect(
      validateInquiry(form({ ...valid, message: "a".repeat(2001) })).errors.message,
    ).toBeDefined();
    expect(validateInquiry(form({ ...valid, name: "A\r\nBcc: x" })).values.name).toBe("A Bcc: x");
  });
});

describe("normalizeMobile", () => {
  it("handles common Philippine formats", () => {
    for (const value of ["09171234567", "639171234567", "+63 917 123 4567", "(0917) 123-4567"]) {
      expect(normalizeMobile(value)).toBe("+639171234567");
    }
    expect(normalizeMobile("12345")).toBeNull();
  });
  it("accepts other countries only with a country code", () => {
    expect(normalizeMobile("+81 90-1234-5678")).toBe("+819012345678");
    expect(normalizeMobile("0082 10 1234 5678")).toBe("+821012345678");
    expect(normalizeMobile("+1 (416) 555-0123")).toBe("+14165550123");
    for (const value of ["010-1234-5678", "416 555 0123", "+63 917 123", "+1234", "+0123456789", "+1 416 555 0123 ext 5"]) {
      expect(normalizeMobile(value), value).toBeNull();
    }
  });
});

describe("isRateLimited", () => {
  it("allows five attempts in ten minutes, then recovers", () => {
    const tries = Array.from({ length: 6 }, (_, i) => isRateLimited("visitor", i));
    expect(tries).toEqual([false, false, false, false, false, true]);
    expect(isRateLimited("visitor", 11 * 60 * 1000)).toBe(false);
  });
});

describe("resolveEmailSettings", () => {
  const env = {
    CONTACT_FORM_ENABLED: "true",
    RESEND_API_KEY: "key",
    INQUIRY_FROM_EMAIL: "from@example.com",
    INQUIRY_TO_EMAIL: "to@example.com",
  };
  it("opens the form only when every condition is met", () => {
    expect(resolveEmailSettings(env, true)).not.toBeNull();
    expect(resolveEmailSettings(env, false)).toBeNull();
    for (const name of Object.keys(env)) {
      expect(resolveEmailSettings({ ...env, [name]: undefined }, true), name).toBeNull();
    }
  });
});
