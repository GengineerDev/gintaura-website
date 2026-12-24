"use client";

import { useEffect } from "react";
import { useConsent } from "./consent";
import { track } from "./tracker";

type Props = { productId: string; productName: string };

export function TrackProductView({ productId, productName }: Props) {
  const consent = useConsent();
  useEffect(() => {
    if (consent !== "granted") return;
    // Waits a moment so the layout has started tracking and sent the page view.
    const timer = setTimeout(() => track("ViewContent", { productId, productName }), 0);
    return () => clearTimeout(timer);
  }, [consent, productId, productName]);
  return null;
}
