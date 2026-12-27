import Link from "next/link";
import { ContactList } from "@/components/contact-list";
import { BreadcrumbData } from "@/components/json-ld";
import { SocialInquiryButtons } from "@/components/social-links";
import { Container, PageIntro, Paragraphs } from "@/components/ui";
import { inquiryChecklist } from "@/content/pages";
import { getProducts } from "@/features/catalog/queries";
import { getBlock, getBusiness, getSocialLinks } from "@/features/content/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Wholesale Moringa Inquiries, Philippines",
  description:
    "Send a wholesale inquiry about Philippine moringa (malunggay) powder, flakes, capsules or tea. Terms and shipping are confirmed case by case.",
  path: "/wholesale",
});

/** For inquiries only. Never add prices, minimum orders or export claims here. */
export default async function WholesalePage() {
  const [products, nextSteps, notice, { contact }, social] = await Promise.all([
    getProducts(),
    getBlock("wholesaleNextSteps"),
    getBlock("wholesaleNotice"),
    getBusiness(),
    getSocialLinks(),
  ]);

  return (
    <>
      <BreadcrumbData trail={[{ name: "Wholesale", path: "/wholesale" }]} />
      <PageIntro title="Wholesale moringa inquiries">
        <p>
          GINTAURA welcomes inquiries about Philippine moringa (malunggay) powder, flakes,
          capsules and tea from businesses in the Philippines and abroad, including Japan, South
          Korea and Canada.
        </p>
      </PageIntro>

      <Container className="grid gap-14 py-14 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="mb-6">What to include in your message</h2>
          <ul className="border-b border-forest/20">
            {inquiryChecklist.map((item) => (
              <li key={item} className="border-t border-forest/20 py-4 text-lg">
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-6">Products</h2>
          <ul className="border-b border-forest/20">
            {products.map(({ slug, name, shortDescription }) => (
              <li key={slug} className="border-t border-forest/20 py-4">
                <Link
                  href={`/products/${slug}`}
                  className="text-lg font-semibold text-forest underline underline-offset-4"
                >
                  {name}
                </Link>
                <p className="mt-1">{shortDescription}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <section className="bg-botanical py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {[nextSteps, notice].map(
            (block) =>
              block && (
                <div key={block.heading} className="border-t-2 border-gold pt-6">
                  <h2 className="mb-4">{block.heading}</h2>
                  <Paragraphs body={block.body} />
                </div>
              ),
          )}
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <h2 className="mb-6">Send your inquiry</h2>
        <div className="mb-6 text-xl empty:hidden">
          <ContactList contact={contact} />
        </div>
        <div className="flex flex-wrap gap-4">
          <SocialInquiryButtons links={social} />
        </div>
      </Container>
    </>
  );
}
