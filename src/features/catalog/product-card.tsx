import Link from "next/link";
import { MediaFrame } from "@/features/media/media-frame";
import { getMedia } from "@/features/media/queries";
import { formatMoney, isPublished, lowestPrice, statusLabel } from "./rules";
import type { Product } from "./types";

export async function ProductCard({ product, flip }: { product: Product; flip: boolean }) {
  const [image] = (await getMedia(`product.${product.slug}`)).filter(
    ({ kind }) => kind === "image",
  );
  const price = lowestPrice(product);
  const sizes = product.variants.map(({ label }) => label).join(", ");

  return (
    <li className="group relative flex flex-col">
      <MediaFrame
        item={image}
        ratio="square"
        flip={flip}
        sizes="(min-width: 1024px) 260px, (min-width: 416px) 50vw, 100vw"
      />
      <h3 className="mt-5">
        <Link
          href={`/products/${product.slug}`}
          className="decoration-gold decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
        >
          {product.name}
        </Link>
      </h3>
      <p className="mt-2">{product.shortDescription}</p>
      {isPublished(product) && sizes && <p className="mt-1">{sizes}</p>}
      {price && <p className="mt-1 font-semibold">{formatMoney(price)}</p>}
      <p className="mt-3 font-semibold text-gold-ink">{statusLabel(product)}</p>
      <p aria-hidden="true" className="mt-auto pt-3 font-semibold text-forest underline underline-offset-4">
        View details
      </p>
    </li>
  );
}

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-12 xs:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} flip={index % 2 === 1} />
      ))}
    </ul>
  );
}
