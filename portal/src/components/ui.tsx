import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { type PackageState, stateNames } from "@/lib/types";

const button =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold disabled:opacity-60";
export const buttonStyle = `${button} bg-forest text-cream hover:bg-forest-deep`;
export const quietButtonStyle = `${button} border-2 border-forest text-forest hover:bg-sage`;
export const inputStyle =
  "min-h-12 w-full rounded-lg border border-forest/40 bg-white px-3 text-charcoal";

export function Title({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1>{children}</h1>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-xl bg-cream p-5 ${className}`}>{children}</section>;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block font-semibold">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-sm">{hint}</span>}
    </label>
  );
}

export function TextInput(props: ComponentProps<"input">) {
  return <input {...props} className={inputStyle} />;
}

const stateColors: Record<PackageState, string> = {
  available: "bg-sage text-forest",
  on_hold: "bg-[#f4e3bd] text-gold-ink",
  damaged: "bg-[#f6d9d3] text-alert",
  missing: "bg-[#f6d9d3] text-alert",
  released: "bg-forest/10 text-forest",
  printed: "bg-forest/10 text-forest",
  void: "bg-charcoal/15 text-charcoal",
};

export function StateBadge({ state }: { state: PackageState }) {
  return (
    <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold ${stateColors[state]}`}>
      {stateNames[state]}
    </span>
  );
}

/** Scrolls sideways on a phone instead of squeezing the columns. */
export function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-cream" tabIndex={0} role="region" aria-label="Table">
      <table className="w-full text-left [&_td]:border-t [&_td]:border-forest/15 [&_td]:px-4 [&_td]:py-3 [&_th]:px-4 [&_th]:py-3 [&_th]:whitespace-nowrap">
        <thead>
          <tr>
            {head.map((name) => (
              <th key={name} scope="col" className="text-sm font-semibold">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl bg-cream p-5">{children}</p>;
}

export function TextLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} className="font-semibold text-forest underline underline-offset-4" />;
}
