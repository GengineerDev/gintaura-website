import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BreadcrumbData, JsonLd } from "@/components/json-ld";
import { SocialInquiryButtons } from "@/components/social-links";
import { ButtonLink, Container, Paragraphs } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { getProductBySlug, getProducts } from "@/features/catalog/queries";
import { TrackProductView } from "@/features/analytics/track-product-view";
import {
  formatMoney,
  isPublished,
  lowestPrice,
  statusLabel,
} from "@/features/catalog/rules";
import type { Product } from "@/features/catalog/types";
import { getSocialLinks } from "@/features/content/queries";
import { MediaFrame } from "@/features/media/media-frame";
import { getMedia } from "@/features/media/queries";
import { pageMetadata } from "@/lib/metadata";

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ slug }));
}

const shortName = ({ name }: Product) => name.replace(/^GINTAURA /, "");

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: shortName(product),
    description: `${product.name}. ${product.shortDescription}`,
    path: `/products/${product.slug}`,
    index: isPublished(product),
  });
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  if (!children) return null;
  return (
    <div className="border-t border-forest/20 py-6">
      <h2 className="mb-2 text-2xl">{title}</h2>
      {children}
    </div>
  );
}

function ProductStructuredData({ product, images }: { product: Product; images: string[] }) {
  const price = lowestPrice(product);
  // Without a confirmed price and stock status there is nothing safe to publish.
  if (!isPublished(product) || !price || !product.availability) return null;
  const url = `${siteConfig.url}/products/${product.slug}`;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        description: product.shortDescription,
        url,
        brand: { "@type": "Brand", name: siteConfig.name },
        ...(images.length > 0 && {
          image: images.map((src) => new URL(src, siteConfig.url).href),
        }),
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: price.currency,
          price: (price.amount / 100).toFixed(2),
          availability:
            product.availability === "inStock"
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
        },
      }}
    />
  );
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [media, social] = await Promise.all([
    getMedia(`product.${product.slug}`),
    getSocialLinks(),
  ]);
  const [mainMedia, ...moreMedia] = media;
  const statements = [...(product.certifications ?? []), ...(product.claims ?? [])].filter(
    ({ evidenceRef }) => evidenceRef.trim() !== "",
  );

  return (
    <Container className="py-8 sm:py-12">
      <ProductStructuredData
        product={product}
        images={media.flatMap((item) => (item.kind === "image" ? [item.src] : []))}
      />
      <BreadcrumbData
        trail={[
          { name: "Shop", path: "/shop" },
          { name: shortName(product), path: `/products/${product.slug}` },
        ]}
      />
      <TrackProductView productId={product.id} productName={product.name} />
      <nav aria-label="Breadcrumb" className="mb-8">
        <Link href="/shop" className="inline-block py-2 font-medium text-forest underline underline-offset-4">
          All products
        </Link>
      </nav>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <MediaFrame item={mainMedia} ratio="square" eager />
          {moreMedia.length > 0 && (
            <div className="grid grid-cols-2 gap-4">
              {moreMedia.map((item) => (
                <MediaFrame key={item.id} item={item} ratio="square" sizes="280px" />
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl">{product.name}</h1>
          <p className="mt-5 text-xl">{product.shortDescription}</p>
          <p className="mt-6 inline-block rounded-full bg-sage px-5 py-2 font-semibold text-forest">
            {statusLabel(product)}
          </p>

          {product.variants.length > 0 && (
            <ul className="mt-6 divide-y divide-forest/20 border-y border-forest/20">
              {product.variants.map((variant) => (
                <li key={variant.id} className="flex justify-between gap-6 py-4">
                  <span>
                    {[variant.label, variant.quantity, variant.netWeight, variant.packaging]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                  <span className="font-semibold">
                    {variant.price ? formatMoney(variant.price) : "Price to be confirmed"}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {!isPublished(product) && (
            <p className="mt-6 max-w-[52ch]">
              We are preparing this product. Sizes, packaging and specifications are being
              finalized. For wholesale requirements, send us a message.
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            <SocialInquiryButtons links={social} />
            <ButtonLink href="/wholesale" variant="secondary">
              Wholesale Inquiries
            </ButtonLink>
            <ButtonLink href="/how-to-order" variant="secondary">
              How ordering will work
            </ButtonLink>
          </div>

          <div className="mt-10">
            {product.description && (
              <Detail title="About this product">
                <Paragraphs body={product.description} />
              </Detail>
            )}
            {product.ingredients && (
              <Detail title="Ingredients">{product.ingredients.join(", ")}</Detail>
            )}
            <Detail title="Directions for use">{product.directions}</Detail>
            <Detail title="Storage">{product.storage}</Detail>
            <Detail title="Warnings and precautions">{product.precautions}</Detail>
            <Detail title="Regulatory information">{product.regulatoryInformation}</Detail>
            <Detail title="Shipping">{product.shippingInformation}</Detail>
            {statements.length > 0 && (
              <Detail title="Verified information">
                <ul className="list-disc pl-5">
                  {statements.map(({ text }) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              </Detail>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
