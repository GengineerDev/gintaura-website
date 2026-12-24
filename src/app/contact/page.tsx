import { ContactList } from "@/components/contact-list";
import { SocialSection } from "@/components/social-section";
import { Container, PageIntro } from "@/components/ui";
import { getBusiness } from "@/features/content/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "How to get in touch with GINTAURA.",
  path: "/contact",
});

export default async function ContactPage() {
  const { contact } = await getBusiness();
  const hasContact = Object.values(contact).some(Boolean);
  return (
    <>
      <PageIntro title="Contact Us">
        <p>
          {hasContact
            ? "We are happy to answer your questions."
            : "We are setting up our customer lines. Our contact details will be posted on this page."}
        </p>
      </PageIntro>
      {hasContact && (
        <Container className="pb-12 text-xl">
          <ContactList contact={contact} />
        </Container>
      )}
      <Container className="pb-20">
        <SocialSection />
      </Container>
    </>
  );
}
