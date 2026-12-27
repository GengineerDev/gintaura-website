import { BreadcrumbData } from "@/components/json-ld";
import { OrderingNotice, OrderSteps } from "@/components/order-steps";
import { SocialInquiryButtons } from "@/components/social-links";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { getProducts } from "@/features/catalog/queries";
import { isPublished } from "@/features/catalog/rules";
import { getSocialLinks } from "@/features/content/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How to Order",
  description: "The simple steps for ordering GINTAURA malunggay (moringa) products once ordering opens. Questions? Message us on our official pages.",
  path: "/how-to-order",
});

export default async function HowToOrderPage() {
  const [products, social] = await Promise.all([getProducts(), getSocialLinks()]);
  const open = products.some(isPublished);
  return (
    <>
      <BreadcrumbData trail={[{ name: "How to Order", path: "/how-to-order" }]} />
      <PageIntro title="How to Order">
        <p>Your GINTAURA products, just a few steps away.</p>
      </PageIntro>
      <Container className="space-y-12 pb-20">
        {!open && <OrderingNotice />}
        <div>
          <h2 className="sr-only">Steps</h2>
          <OrderSteps />
        </div>
        {social.length > 0 && (
          <div>
            <h2 className="mb-6">Questions? Message us</h2>
            <div className="flex flex-wrap gap-4">
              <SocialInquiryButtons links={social} />
            </div>
          </div>
        )}
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/shop">Explore Our Products</ButtonLink>
          <ButtonLink href="/faqs" variant="secondary">
            Read the FAQs
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
