import type { BusinessDetails } from "@/features/content/types";

/** Renders nothing until at least one contact detail is confirmed. */
export function ContactList({ contact }: { contact: BusinessDetails["contact"] }) {
  const { phone, email, address } = contact;
  if (!phone && !email && !address) return null;
  return (
    <address className="space-y-1 not-italic">
      {phone && (
        <p>
          <a data-contact="phone" className="underline underline-offset-4" href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
            {phone}
          </a>
        </p>
      )}
      {email && (
        <p>
          <a data-contact="email" className="underline underline-offset-4" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      )}
      {address && <p>{address}</p>}
    </address>
  );
}
