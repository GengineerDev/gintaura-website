import type { SocialLink } from "@/features/content/queries";
import { SocialIcon } from "./social-icons";

type SocialAnchorProps = {
  link: SocialLink;
  className: string;
  /** Shows only the icon. The name is still read out by screen readers. */
  iconOnly?: boolean;
  /** Words before the platform name, such as "Ask us on". */
  prefix?: string;
};

/** Every link to a GINTAURA social page uses this, so they all behave alike. */
export function SocialAnchor({ link, className, iconOnly, prefix }: SocialAnchorProps) {
  const { platform, label, url } = link;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      data-contact={platform}
      className={className}
    >
      <SocialIcon platform={platform} />
      {iconOnly ? (
        <span className="sr-only">GINTAURA on {label}</span>
      ) : (
        <span>{prefix ? `${prefix} ${label}` : label}</span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Facebook and Instagram buttons for questions about products and orders. */
export function SocialInquiryButtons({ links }: { links: SocialLink[] }) {
  return links
    .filter(({ platform }) => platform !== "tiktok")
    .map((link) => (
      <SocialAnchor
        key={link.platform}
        link={link}
        prefix="Ask us on"
        className="inline-flex min-h-13 items-center gap-3 rounded-full bg-forest px-7 font-semibold text-cream hover:bg-forest-deep"
      />
    ));
}
