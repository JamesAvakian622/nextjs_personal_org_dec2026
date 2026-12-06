"use client";

import Link from "next/link";
import { useState } from "react";

import { catalogHref } from "@/lib/href";
import type { Category } from "@/lib/types";

export function FooterTopicAccordion({ categories }: { categories: Category[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <div>
      <h2 className="text-xs tracking-[0.16em] uppercase text-muted">Subject topics</h2>
      <ul className="mt-4 space-y-2">
        {categories.map((category) => {
          const open = openSlug === category.slug;
          return (
            <li key={category.slug} className="border border-line bg-paper">
              <button
                type="button"
                aria-expanded={open}
                onClick={() =>
                  setOpenSlug((current) =>
                    current === category.slug ? null : category.slug,
                  )
                }
                className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left text-sm"
              >
                <span className="font-medium text-ink">{category.name}</span>
                <span className="text-xs tracking-[0.14em] text-muted uppercase">
                  {open ? "Close" : "Open"}
                </span>
              </button>
              {open ? (
                <div className="border-t border-line px-3 py-3">
                  <Link
                    href={catalogHref({ category: category.slug })}
                    className="text-xs tracking-[0.14em] text-stamp uppercase"
                  >
                    Open {category.name}
                  </Link>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {category.subcategories.map((subcategory) => (
                      <li key={subcategory.slug}>
                        <Link
                          href={`/topics/${subcategory.slug}`}
                          className="hover:text-ink"
                        >
                          {subcategory.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
