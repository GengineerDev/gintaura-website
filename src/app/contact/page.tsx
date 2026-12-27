import Link from "next/link";
import { ContactList } from "@/components/contact-list";
import { BreadcrumbData } from "@/components/json-ld";
import { SocialSection } from "@/components/social-section";
import { Container, PageIntro } from "@/components/ui";
import { getBusiness } from "@/features/content/queries";
import { InquiryForm } from "@/features/inquiries/inquiry-form";
import { isInquiryFormOpen } from "@/features/inquiries/send";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact GINTAURA: Products and Wholesale",
  description: "Contact GINTAURA about malunggay (moringa) powder, flakes, capsules and tea, or to send a wholesale inquiry from the Philippines or abroad.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contact } = await getBusiness();
  const hasContact = Object.values(contact).some(Boolean);
  const formOpen = isInquiryFormOpen();
  return (
    <>
      <BreadcrumbData trail={[{ name: "Contact", path: "/contact" }]} />
      <PageIntro title="Contact Us">
        <p>
          {hasContact || formOpen
            ? "We are happy to answer your questions."
            : "Send us a message on one of our official pages. More ways to reach us will be posted here."}
        </p>
      </PageIntro>
      {hasContact && (
        <Container className="pb-12 text-xl">
          <ContactList contact={contact} />
        </Container>
      )}
      {formOpen && (
        <Container className="pb-16">
          <h2 className="mb-8">Send Us a Message</h2>
          <InquiryForm />
        </Container>
      )}
      <Container className="pb-16">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          <div className="border-t-2 border-gold pt-6">
            <h2 className="text-2xl">Asking about a product?</h2>
            <p className="mt-3">
              Tell us which product you are interested in and what you would like to know.
            </p>
          </div>
          <div className="border-t-2 border-gold pt-6">
            <h2 className="text-2xl">Buying for a business?</h2>
            <p className="mt-3">
              Tell us the product, quantity, country and any packaging needs.{" "}
              <Link href="/wholesale" className="font-medium text-forest underline underline-offset-4">
                See what to include
              </Link>
            </p>
          </div>
        </div>
      </Container>
      <Container className="pb-20">
        <SocialSection />
      </Container>
    </>
  );
}
