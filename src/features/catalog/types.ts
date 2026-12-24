/** Amounts are integer centavos, to avoid floating-point rounding. */
export type Money = {
  amount: number;
  currency: "PHP";
};

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  sku: string;
  label: string;
  /** null = price not confirmed; the variant must not be purchasable. */
  price: Money | null;
};

/** A claim or certification may only be shown with evidence on file. */
export type VerifiedStatement = {
  text: string;
  /** Internal reference to the supporting document. Never displayed. */
  evidenceRef: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  images: ProductImage[];
  variants: ProductVariant[];
  /** Omit when not supplied, so the UI hides the section instead of guessing. */
  ingredients?: string[];
  certifications?: VerifiedStatement[];
  claims?: VerifiedStatement[];
};
