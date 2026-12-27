import { BreadcrumbData } from "@/components/json-ld";
import { OrderingNotice } from "@/components/order-steps";
import { ButtonLink, Container, PageIntro } from "@/components/ui";
import { ProductGrid } from "@/features/catalog/product-card";
import { getProducts } from "@/features/catalog/queries";
import { isPublished } from "@/features/catalog/rules";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Moringa Powder, Flakes, Capsules & Tea",
  description:
    "The first four GINTAURA products, all coming soon: malunggay (moringa) powder, flakes, capsules and tea from a Philippine brand.",
  path: "/shop",
});

export default async function ShopPage() {
  const products = await getProducts();
  return (
    <>
      <BreadcrumbData trail={[{ name: "Shop", path: "/shop" }]} />
      <PageIntro title="Our Products">
        <p>
          Four malunggay (moringa) products to begin with, and more natural products in time.
        </p>
      </PageIntro>
      <Container className="pb-20">
        {!products.some(isPublished) && (
          <div className="mb-12">
            <OrderingNotice />
          </div>
        )}
        <h2 className="sr-only">Malunggay products</h2>
        <ProductGrid products={products} />
        <div className="mt-16 border-t border-forest/20 pt-10">
          <h2>Buying for a business?</h2>
          <p className="mt-4 max-w-[58ch]">
            Tell us the product, quantity and country, and we will tell you what we can confirm.
          </p>
          <ButtonLink href="/wholesale" className="mt-7">
            Wholesale Inquiries
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
