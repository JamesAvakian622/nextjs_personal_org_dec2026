import Link from "next/link";

import { AddToCart } from "@/components/add-to-cart";
import { Plate } from "@/components/plate";
import { categoryBySlug } from "@/lib/catalog-data";
import { formatMoney } from "@/lib/money";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const category = categoryBySlug(product.categorySlug);
  const image = product.images[0];

  return (
    <article className="flex flex-col border border-line bg-paper-2">
      <Link href={`/products/${product.slug}`} className="block" prefetch>
        {image && (
          <span className="block aspect-[5/4] overflow-hidden border-b border-line">
            <Plate
              categorySlug={product.categorySlug}
              group={image.group}
              label={image.label}
              title={product.title}
              imageId={image.id}
            />
          </span>
        )}
        <span className="block px-4 pt-4">
          <span className="text-[11px] tracking-[0.16em] text-muted uppercase">
            {category?.name}
          </span>
          <span className="mt-1 block font-display text-2xl leading-tight text-ink">
            {product.title}
          </span>
          <span className="mt-3 block text-sm">{formatMoney(product.price)}</span>
        </span>
      </Link>
      <div className="mt-auto flex items-center justify-between px-4 py-4">
        <Link
          href={`/products/${product.slug}`}
          className="text-xs tracking-[0.14em] uppercase text-stamp"
          prefetch
        >
          View
        </Link>
        <AddToCart
          compact
          slug={product.slug}
          title={product.title}
          price={product.price}
          categorySlug={product.categorySlug}
        />
      </div>
    </article>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p className="border border-dashed border-line px-6 py-16 text-center text-muted">
        Nothing in this fitment. Clear a filter or choose another model.
      </p>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
