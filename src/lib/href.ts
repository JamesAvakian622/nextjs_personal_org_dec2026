import type { CatalogFilter } from "@/lib/types";

export function catalogHref(filter: CatalogFilter = {}) {
  const params = new URLSearchParams();
  if (filter.category) params.set("category", filter.category);
  if (filter.subcategory) params.set("subcategory", filter.subcategory);
  if (filter.model) params.set("model", filter.model);
  const query = params.toString();
  return query ? `/catalog?${query}` : "/catalog";
}

export function readFilter(
  source: {
    category?: string | string[];
    subcategory?: string | string[];
    model?: string | string[];
  },
): CatalogFilter {
  const one = (value: string | string[] | undefined) =>
    typeof value === "string" && value.length > 0 ? value : undefined;

  return {
    category: one(source.category),
    subcategory: one(source.subcategory),
    model: one(source.model),
  };
}
