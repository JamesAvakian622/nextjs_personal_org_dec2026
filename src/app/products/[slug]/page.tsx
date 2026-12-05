import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { AddToCart } from "@/components/add-to-cart";
import { ImageAccordion } from "@/components/image-accordion";
import { products as seedProducts, categoryBySlug, subcategoryBySlug, modelBySlug } from "@/lib/catalog-data";
import { catalogHref } from "@/lib/href";
import { formatMoney, stockLabel } from "@/lib/money";
import { getSiteUrl } from "@/lib/site";
import { getProduct } from "@/lib/store";

export function generateStaticParams() {
  return seedProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  return {
    title: product?.title ?? "Part",
    description: product?.summary,
    alternates: { canonical: `/products/${slug}` },
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-sm text-muted">Opening the part…</p>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({
  params,
}: {
  params: PageProps<"/products/[slug]">["params"];
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const category = categoryBySlug(product.categorySlug);
  const subcategory = subcategoryBySlug(product.categorySlug, product.subcategorySlug);
  
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.summary,
    sku: product.slug,
    category: category?.name,
    brand: {
      "@type": "Brand",
      name: "My Personal Organizer"
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.price / 100).toFixed(2),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: new URL(`/products/${product.slug}`, getSiteUrl()).toString(),
      seller: {
        "@type": "Organization",
        name: "My Personal Organizer"
      }
    },
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getSiteUrl().toString()
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Catalog",
        item: new URL("/catalog", getSiteUrl()).toString()
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category?.name || "Category",
        item: new URL(catalogHref({ category: product.categorySlug }), getSiteUrl()).toString()
      },
      ...(subcategory ? [{
        "@type": "ListItem",
        position: 4,
        name: subcategory.name,
        item: new URL(catalogHref({ 
          category: product.categorySlug,
          subcategory: product.subcategorySlug 
        }), getSiteUrl()).toString()
      }] : []),
      {
        "@type": "ListItem",
        position: subcategory ? 5 : 4,
        name: product.title,
        item: new URL(`/products/${product.slug}`, getSiteUrl()).toString()
      }
    ]
  };

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(productStructuredData).replace(/</g, "\\u003c"),
      }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c"),
      }}
    />
    <div className="mx-auto max-w-7xl px-6 py-10">
      <p className="text-sm text-muted">
        <Link href="/catalog" className="hover:text-ink">
          Catalog
        </Link>
        <span> / </span>
        <Link
          href={catalogHref({
            category: product.categorySlug,
            subcategory: product.subcategorySlug,
          })}
          className="hover:text-ink"
        >
          {category?.name}
        </Link>
      </p>
      <div className="mt-6 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ImageAccordion
            key={product.slug}
            title={product.title}
            categorySlug={product.categorySlug}
            images={product.images}
          />
        </div>
        <div className="lg:col-span-5">
          <p className="text-xs tracking-[0.18em] text-stamp uppercase">{category?.name}</p>
          <h1 className="mt-2 font-display text-5xl leading-none">{product.title}</h1>
          <p className="mt-5 text-lg leading-8 text-muted">{product.summary}</p>
          <p className="mt-6 font-display text-4xl">{formatMoney(product.price)}</p>
          <p className="mt-2 text-sm">{stockLabel(product.stock)}</p>
          <AddToCart
            slug={product.slug}
            title={product.title}
            price={product.price}
            categorySlug={product.categorySlug}
          />
          <h2 className="mt-10 text-xs tracking-[0.16em] uppercase text-muted">Pricing tiers</h2>
          <table className="mt-3 w-full text-sm">
            <tbody>
              {product.pricingTiers.map((tier) => (
                <tr key={tier.label} className="border-t border-line">
                  <th className="py-2 text-left font-normal">{tier.label}</th>
                  <td className="py-2 text-right text-muted">from {tier.minQty}</td>
                  <td className="py-2 text-right">{formatMoney(tier.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2 className="mt-8 text-xs tracking-[0.16em] uppercase text-muted">Specifications</h2>
          <dl className="mt-3">
            {product.specs.map((spec) => (
              <div key={spec.label} className="grid grid-cols-2 gap-4 border-t border-line py-2 text-sm">
                <dt className="text-muted">{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8 text-xs tracking-[0.16em] uppercase text-muted">Fits</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.modelSlugs.map((slug) => (
              <Link
                key={slug}
                href={catalogHref({ model: slug, category: product.categorySlug })}
                className="border border-line px-3 py-1 text-sm"
              >
                {modelBySlug(slug)?.name ?? slug}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
