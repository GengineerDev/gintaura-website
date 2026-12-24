/** Amounts are integer centavos, to avoid floating-point rounding. */
export type Money = {
  amount: number;
  currency: "PHP";
};

export type ProductVariant = {
  id: string;
  sku: string;
  label: string;
  netWeight?: string;
  /** For example, the number of capsules or tea bags. */
  quantity?: string;
  packaging?: string;
  /** null = price not confirmed; the variant must not be purchasable. */
  price: Money | null;
  /** null = not tracked. Never displayed. */
  stock: number | null;
};

/** A claim or certification may only be shown with evidence on file. */
export type VerifiedStatement = {
  text: string;
  /** Internal reference to the supporting document. Never displayed. */
  evidenceRef: string;
};

/**
 * draft: no page. comingSoon: name and short description only, not indexed.
 * published: every supplied detail is shown.
 */
export type PublicationStatus = "draft" | "comingSoon" | "published";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  publicationStatus: PublicationStatus;
  availability: "inStock" | "outOfStock" | null;
  variants: ProductVariant[];
  /** Omit when not supplied, so the UI hides the section instead of guessing. */
  description?: string[];
  ingredients?: string[];
  directions?: string;
  storage?: string;
  precautions?: string;
  regulatoryInformation?: string;
  shippingInformation?: string;
  certifications?: VerifiedStatement[];
  claims?: VerifiedStatement[];
};
