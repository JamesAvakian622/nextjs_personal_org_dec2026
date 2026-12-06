import Link from "next/link";
import { Suspense } from "react";

import { ModelIcons } from "@/components/model-icons";
import { ProductGrid } from "@/components/product-grid";
import { models as seedModels } from "@/lib/catalog-data";
import { getFeaturedProducts, getModels } from "@/lib/store";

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
              Open the catalog for a line, or choose a model. The grid narrows from the
              address bar, without a reload.
            </p>
            <Link
              href="/catalog"
              className="mt-8 inline-block bg-action px-5 py-3 text-sm tracking-[0.16em] text-on-action uppercase"
            >
              Browse the case
            </Link>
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

async function HomeModels() {
  const models = await getModels();
  return <ModelIcons models={models} filter={{}} />;
}

async function Featured() {
  const products = await getFeaturedProducts();
  return <ProductGrid products={products} />;
}
