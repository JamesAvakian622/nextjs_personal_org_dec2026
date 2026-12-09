import Link from "next/link";
import { Suspense } from "react";

import { CatalogLinkButtonGrid } from "@/components/catalog-link-button-grid";
import { CategoryGrid } from "@/components/category-grid";
import { ModelIcons } from "@/components/model-icons";
import { ProductGrid } from "@/components/product-grid";
import { categories as seedCategories, models as seedModels } from "@/lib/catalog-data";
import { getCategories, getFeaturedProducts, getModels } from "@/lib/store";

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:py-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.22em] text-stamp uppercase">My Personal Organizer</p>
            <h1 className="mt-4 font-display text-5xl  leading-[1.05] text-ink sm:text-6xl">
              My Favorite Information
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              Buttons mirror Catalog topics. Hover to activate, then open the matching page.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catalog"
                className="inline-block bg-action px-5 py-3 text-sm font-bold tracking-[0.16em] text-on-action uppercase"
              >
                Open Catalog
              </Link>
              <Link
                href="/sitemap"
                className="inline-block border border-line px-5 py-3 text-sm font-bold tracking-[0.16em] uppercase hover:border-action hover:bg-action hover:text-on-action"
              >
                Site map
              </Link>
            </div>
          </div>
          <div className="mt-12">
            <p className="mb-4 text-xs tracking-[0.18em] text-stamp uppercase">
              Catalog button grid
            </p>
            <Suspense
              fallback={
                <CatalogLinkButtonGrid
                  links={seedCategories.flatMap((category) => category.subcategories)}
                />
              }
            >
              <HomeCatalogLinks />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.18em] text-stamp uppercase">Subjects</p>
              <h2 className="mt-2 font-display text-3xl">Open a section</h2>
            </div>
            <p className="text-sm text-muted">2 × 3 grid · six subject buttons</p>
          </div>
          <Suspense fallback={<CategoryGrid categories={seedCategories} />}>
            <HomeCategories />
          </Suspense>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl">Choose a model</h2>
          <p className="hidden text-sm text-muted sm:block">Click again to clear the fitment.</p>
        </div>
        <Suspense fallback={<ModelIcons models={seedModels} filter={{}} />}>
          <HomeModels />
        </Suspense>
        <div className="mt-14">
          <h2 className="font-display text-3xl">On the bench</h2>
          <div className="mt-6">
            <Suspense fallback={<p className="text-sm text-muted">Loading the case…</p>}>
              <Featured />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}

async function HomeCatalogLinks() {
  const categories = await getCategories();
  const links = [...categories]
    .sort((a, b) => a.order - b.order)
    .flatMap((category) => category.subcategories);

  return <CatalogLinkButtonGrid links={links} />;
}

async function HomeCategories() {
  const categories = await getCategories();
  return <CategoryGrid categories={categories} />;
}

async function HomeModels() {
  const models = await getModels();
  return <ModelIcons models={models} filter={{}} />;
}

async function Featured() {
  const products = await getFeaturedProducts();
  return <ProductGrid products={products} />;
}
