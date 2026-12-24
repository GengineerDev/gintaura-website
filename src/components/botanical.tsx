import Image from "next/image";
import { botanicalSprig } from "@/config/brand-assets";

/** Decorative only, so it is hidden from screen readers. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <Image
      src={botanicalSprig}
      width={800}
      height={660}
      alt=""
      unoptimized
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
