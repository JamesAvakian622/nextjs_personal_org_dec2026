import Link from "next/link";
import { Suspense } from "react";

import { ModelIcons } from "@/components/model-icons";
import { ProductGrid } from "@/components/product-grid";
import { models as seedModels } from "@/lib/catalog-data";
import { getFeaturedProducts, getModels } from "@/lib/store";
import { sections } from "@/lib/sections-data";

export default function HomePage() {
  const rowNames = ["My Organizer", "My Cars", "My Real Estate", "My YouTube", "Professionals", "Seasons"];
  
  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-4">
          <div className="mb-12 text-center">
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
            My Personal Organizer
            </h1>
       
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {rowNames.map((rowName) => {
              const rowSections = sections.filter(s => s.name === rowName);
              return (
                <div key={rowName} className="flex flex-col">
                  <h2 className="mb-4 font-display text-xl text-ink">{rowName}</h2>
                  <div className="flex flex-col gap-3">
                    {rowSections.map((section) => (
                      <Link
                        key={section.slug}
                        href={`/sections/${section.slug}`}
                        className="group relative flex flex-col border border-line bg-paper-2 p-4 transition-all hover:border-action hover:bg-action hover:text-on-action hover:shadow-lg"
                      >
                        <div className="flex h-full flex-col">
                          <div className="mb-2 text-xs tracking-[0.16em] uppercase opacity-70 group-hover:opacity-100">
                            {section.name}
                          </div>
                          <div className="font-display text-2xl leading-tight">
                            {String(section.id).padStart(2, '0')}
                          </div>
                          <div className="mt-auto pt-2 text-xs leading-tight opacity-80 group-hover:opacity-100">
                            {section.description}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 bg-paper px-8 py-12 text-center">
            <p className="text-xs tracking-[0.22em] text-stamp uppercase">Organization Hub</p>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
              24 Sections Across 6 Categories
            </h2>
            <p className="mt-6 mx-auto max-w-2xl text-lg leading-8 text-muted">
              Browse our complete catalog organized into 6 specialized categories. Each section contains 6 carefully curated models.
            </p>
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
