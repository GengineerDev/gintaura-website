import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { siteConfig } from "@/config/site";
import type { ContentStatus } from "@/features/content/types";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

const buttonStyles = {
  primary: "bg-forest text-cream hover:bg-forest-deep",
  secondary:
    "border-2 border-forest text-forest hover:bg-forest hover:text-cream",
};

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: keyof typeof buttonStyles;
};

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-13 items-center justify-center rounded-full px-7 py-3 text-center font-semibold transition-colors ${buttonStyles[variant]} ${className}`}
    />
  );
}

export function Paragraphs({ body }: { body: readonly string[] }) {
  return (
    <div className="max-w-[62ch] space-y-4">
      {body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

/** Appears only when drafts are being reviewed, never on the public site. */
export function DraftMark({ status }: { status: ContentStatus }) {
  if (status === "published" || !siteConfig.showDrafts) return null;
  return (
    <p className="mb-3 inline-block rounded bg-gold-ink px-3 py-1 text-sm font-semibold text-cream">
      Draft for review
    </p>
  );
}

export function PageIntro({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="bg-linear-to-b from-botanical to-ivory">
      <Container className="pt-12 pb-10 sm:pt-20 sm:pb-14">
        <h1 className="max-w-[18ch]">{title}</h1>
        {children && (
          <div className="mt-6 max-w-[58ch] text-lg sm:text-xl">{children}</div>
        )}
      </Container>
    </div>
  );
}
