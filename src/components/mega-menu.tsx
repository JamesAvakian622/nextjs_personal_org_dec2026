import Link from "next/link";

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
              className={`font-display text-2xl ${
                filter.category === category.slug ? "text-stamp" : "text-ink"
              }`}
            >
              {category.name}
            </Link>
            <p className="mt-1 text-xs leading-5 text-muted">{category.blurb}</p>
            <ul className="mt-4 space-y-3">
              {category.subcategories.map((subcategory) => {
                const active =
                  filter.category === category.slug &&
                  filter.subcategory === subcategory.slug;
                return (
                  <li key={subcategory.slug}>
                    <Link
                      href={catalogHref({
                        category: category.slug,
                        subcategory: subcategory.slug,
                        model: filter.model,
                      })}
                      prefetch={true}
                      onClick={onNavigate}
                      className={`block text-sm ${active ? "text-stamp" : "text-ink"}`}
                    >
                      <span className="block">{subcategory.name}</span>
                      <span className="block text-xs text-muted">{subcategory.description}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={`/products/${category.featured.productSlug}`}
              onClick={onNavigate}
              className="mt-5 block border border-line px-3 py-3 hover:border-ink"
              prefetch
            >
              <span className="text-[11px] tracking-[0.16em] text-brass uppercase">
                {category.featured.kicker}
              </span>
              <span className="mt-1 block text-sm">{category.featured.title}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
