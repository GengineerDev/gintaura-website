import { OrderingNotice } from "@/components/order-steps";
import { Container, PageIntro } from "@/components/ui";
import { ProductGrid } from "@/features/catalog/product-card";
import { getProducts } from "@/features/catalog/queries";
import { isPublished } from "@/features/catalog/rules";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shop",
  description:
    "See the first four GINTAURA products: malunggay capsules, powder, flakes and tea.",
  path: "/shop",
});

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <PageIntro title="Our Products">
        <p>Four malunggay products to begin with, and more natural products in time.</p>
      </PageIntro>
      <Container className="pb-20">
        {!products.some(isPublished) && (
          <div className="mb-12">
            <OrderingNotice />
          </div>
        )}
        <h2 className="sr-only">Malunggay products</h2>
        <ProductGrid products={products} />
      </Container>
    </>
  );
}
