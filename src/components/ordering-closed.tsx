import { OrderingNotice } from "./order-steps";
import { ButtonLink, Container, PageIntro } from "./ui";

/**
 * Shown on every commerce route. There is no cart, order or payment code
 * behind these pages yet, so nothing can be submitted.
 */
export function OrderingClosed({ title }: { title: string }) {
  return (
    <>
      <PageIntro title={title} />
      <Container className="pb-20">
        <OrderingNotice />
        <ButtonLink href="/shop" className="mt-8">
          Explore Our Products
        </ButtonLink>
      </Container>
    </>
  );
}
