import Link from "next/link";

import { catalogHref } from "@/lib/href";
import type { Category } from "@/lib/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const items = [...categories].sort((a, b) => a.order - b.order).slice(0, 6);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((category) => (
        <Link
          key={category.slug}
          href={catalogHref({ category: category.slug })}
          className="group border border-line bg-paper px-5 py-6 transition hover:border-ink"
        >
          <p className="font-display text-3xl text-ink group-hover:text-stamp">
            {category.name}
          </p>
          <p className="mt-2 text-sm leading-6 text-muted">{category.blurb}</p>
          <p className="mt-5 text-xs tracking-[0.16em] text-brass uppercase">
            {category.subcategories.length} topics · Open
          </p>
          <div className="mt-4 border border-line px-3 py-3">
            <p className="text-[11px] tracking-[0.16em] text-brass uppercase">
              {category.featured.kicker}
            </p>
            <p className="mt-1 text-sm text-ink">{category.featured.title}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
