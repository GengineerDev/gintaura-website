import { ButtonLink, Container, PageIntro } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageIntro title="We could not find that page">
        <p>The link may be old, or the address may have a typing mistake.</p>
      </PageIntro>
      <Container className="flex flex-wrap gap-4 pb-24">
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/shop" variant="secondary">
          Explore Our Products
        </ButtonLink>
      </Container>
    </>
  );
}
