import { ContactList } from "@/components/contact-list";
import { SocialSection } from "@/components/social-section";
import { Container, PageIntro } from "@/components/ui";
import { getBusiness } from "@/features/content/queries";
import { InquiryForm } from "@/features/inquiries/inquiry-form";
import { isInquiryFormOpen } from "@/features/inquiries/send";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to get in touch with GINTAURA.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contact } = await getBusiness();
  const hasContact = Object.values(contact).some(Boolean);
  const formOpen = isInquiryFormOpen();
  return (
    <>
      <PageIntro title="Contact Us">
        <p>
          {hasContact || formOpen
            ? "We are happy to answer your questions."
            : "We are setting up our customer lines. Our contact details will be posted on this page."}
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
      <Container className="pb-20">
        <SocialSection />
      </Container>
    </>
  );
}
