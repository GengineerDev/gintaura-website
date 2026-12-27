import { BreadcrumbData } from "@/components/json-ld";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { getFaqs } from "@/features/content/queries";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Moringa and Malunggay Questions",
  description: "Is malunggay the same as moringa? Can I order now? Do you accept wholesale inquiries? Read answers to common questions about GINTAURA.",
  path: "/faqs",
});

export default async function FaqsPage() {
  const faqs = await getFaqs();
  return (
    <>
      <BreadcrumbData trail={[{ name: "FAQs", path: "/faqs" }]} />
      <PageIntro title="Frequently Asked Questions" />
      <Container className="pb-20">
        <div className="max-w-3xl border-b border-forest/20">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group border-t border-forest/20">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-xl text-forest [&::-webkit-details-marker]:hidden">
                {question}
                <svg
                  viewBox="0 0 20 20"
                  className="size-5 shrink-0 transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 7l6 6 6-6" />
                </svg>
              </summary>
              <p className="max-w-[62ch] pb-6">{answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Contact Us</ButtonLink>
          <ButtonLink href="/shop" variant="secondary">
            Explore Our Products
          </ButtonLink>
          <ButtonLink href="/wholesale" variant="secondary">
            Wholesale Inquiries
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
