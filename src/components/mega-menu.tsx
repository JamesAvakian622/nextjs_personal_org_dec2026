import Link from "next/link";

import { CatalogLinkButtonGrid } from "@/components/catalog-link-button-grid";
import { catalogHref } from "@/lib/href";
import type { CatalogFilter, Category } from "@/lib/types";

export function MegaMenu({
  categories,
  filter,
  onNavigate,
}: {
  categories: Category[];
  filter: CatalogFilter;
  onNavigate: () => void;
}) {
  return (
    <div className="absolute inset-x-0 top-full z-50 border-t border-line bg-paper shadow-[0_24px_40px_rgba(28,25,21,0.08)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-3 xl:grid-cols-6">
        {categories.map((category) => (
          <div key={category.slug}>
            <Link
              href={catalogHref({ category: category.slug, model: filter.model })}
              prefetch={true}
              onClick={onNavigate}
              className={`block font-display text-2xl font-bold transition hover:bg-action hover:text-on-action ${
                filter.category === category.slug ? "text-stamp" : "text-ink"
              }`}
            >
              {category.name}
            </Link>
            <p className="mt-1 text-xs leading-5 text-muted">{category.blurb}</p>
            <ul className="mt-4 space-y-3">
              {category.subcategories.map((subcategory) => (
                <li key={subcategory.slug}>
                  <Link
                    href={`/topics/${subcategory.slug}`}
                    prefetch={true}
                    onClick={onNavigate}
                    className="group block border border-transparent px-2 py-2 text-sm font-bold text-ink transition hover:border-action hover:bg-action hover:text-on-action"
                  >
                    <span className="block">{subcategory.name}</span>
                    <span className="block text-xs font-normal text-muted group-hover:text-on-action/75">
                      {subcategory.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/products/${category.featured.productSlug}`}
              onClick={onNavigate}
              className="group mt-5 block border border-line px-3 py-3 font-bold transition hover:border-action hover:bg-action hover:text-on-action"
              prefetch
            >
              <span className="text-[11px] font-normal tracking-[0.16em] text-brass uppercase group-hover:text-on-action/75">
                {category.featured.kicker}
              </span>
              <span className="mt-1 block text-sm">{category.featured.title}</span>
            </Link>
            <div className="mt-5 border-t border-line pt-4">
              <p className="text-[11px] tracking-[0.16em] text-brass uppercase">Column map</p>
              <div className="mt-3">
                <CatalogLinkButtonGrid
                  links={category.subcategories}
                  onNavigate={onNavigate}
                  compact
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
