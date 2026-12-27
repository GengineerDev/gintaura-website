"use client";

import { buttonStyle } from "@/components/ui";

export function PrintButton() {
  return <button type="button" onClick={() => window.print()} className={buttonStyle}>Print</button>;
}
