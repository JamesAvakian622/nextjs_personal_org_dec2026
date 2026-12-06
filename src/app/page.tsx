import Link from "next/link";
import { Suspense } from "react";

import { CategoryGrid } from "@/components/category-grid";
import { ModelIcons } from "@/components/model-icons";
import { ProductGrid } from "@/components/product-grid";
import { categories as seedCategories, models as seedModels } from "@/lib/catalog-data";
import { getCategories, getFeaturedProducts, getModels } from "@/lib/store";

export default function HomePage() {
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24">
          <div>
            <p className="text-xs tracking-[0.22em] text-stamp uppercase">Fitment desk</p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
              Parts, filed by the vehicle they belong to.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              Open a subject from the grid, browse the catalog, or jump to the site map.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/catalog"
                className="inline-block bg-action px-5 py-3 text-sm tracking-[0.16em] text-on-action uppercase"
              >
                Browse the case
              </Link>
              <Link
                href="/sitemap"
                className="inline-block border border-line px-5 py-3 text-sm tracking-[0.16em] uppercase hover:border-ink"
              >
                Site map
              </Link>
            </div>
          </div>
          <div className="border border-line bg-pine px-6 py-8 text-on-pine">
            <p className="text-xs tracking-[0.18em] uppercase text-on-pine/70">Four lines</p>
            <ul className="mt-6 space-y-4 font-display text-3xl">
              <li>Ridge overland</li>
              <li>Sable coupe</li>
              <li>Metro EV</li>
              <li>Track spec</li>
            </ul>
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
