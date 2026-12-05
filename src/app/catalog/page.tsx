import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ModelIcons } from "@/components/model-icons";
import { ProductGrid } from "@/components/product-grid";
import { catalogHref, readFilter } from "@/lib/href";
import { categoryBySlug, modelBySlug, subcategoryBySlug } from "@/lib/catalog-data";
import { getDataSource, getModels, getProducts } from "@/lib/store";

export async function generateMetadata({
  searchParams,
}: PageProps<"/catalog">): Promise<Metadata> {
  const filter = readFilter(await searchParams);
  const category = categoryBySlug(filter.category);
  const subcategory = subcategoryBySlug(filter.category, filter.subcategory);
  const model = modelBySlug(filter.model);
  const title = [
    subcategory?.name ?? category?.name ?? "Catalog",
    model?.name,
  ]
    .filter(Boolean)
    .join(" for ");

  return {
    title,
    description: subcategory?.description
      ?? category?.blurb
      ?? "Explore performance parts by vehicle category, subcategory, and fitment.",
    alternates: { canonical: catalogHref(filter) },
  };
}

export default function CatalogPage({ searchParams }: PageProps<"/catalog">) {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-sm text-muted">Loading fitment…</p>}>
      <Catalog searchParams={searchParams} />
    </Suspense>
  );
}

async function Catalog({
  searchParams,
}: {
  searchParams: PageProps<"/catalog">["searchParams"];
}) {
  const filter = readFilter(await searchParams);
  const [models, products, source] = await Promise.all([
    getModels(),
    getProducts(filter),
    getDataSource(),
  ]);
  const category = categoryBySlug(filter.category);
  const subcategory = subcategoryBySlug(filter.category, filter.subcategory);
  const model = modelBySlug(filter.model);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">Catalog</p>
      <h1 className="mt-2 font-display text-5xl">
        {category?.name ?? "All parts"}
        {model ? ` for ${model.name}` : ""}
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        {subcategory
          ? subcategory.description
          : "Model icons and the menu write the filter into the URL. The grid follows."}
      </p>
      <div className="mt-8">
        <ModelIcons models={models} filter={filter} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">
          {products.length} {products.length === 1 ? "part" : "parts"}
          {source === "mongodb" ? " · MongoDB" : " · seed catalog"}
        </span>
        {(filter.category || filter.model) && (
          <Link href="/catalog" className="text-stamp">
            Clear filters
          </Link>
        )}
        {filter.category && (
          <Link href={catalogHref({ model: filter.model })} className="border border-line px-2 py-1">
            {category?.name}
          </Link>
        )}
        {filter.subcategory && (
          <span className="border border-line px-2 py-1">{subcategory?.name}</span>
        )}
        {filter.model && (
          <Link
            href={catalogHref({
              category: filter.category,
              subcategory: filter.subcategory,
            })}
            className="border border-line px-2 py-1"
          >
            {model?.name}
          </Link>
        )}
      </div>
      <div className="mt-8">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
