import type { MetadataRoute } from "next";

import { catalogHref } from "@/lib/href";
import { legalDocuments } from "@/lib/legal";
import { getSiteUrl } from "@/lib/site";
import { getCategories, getAllProducts } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl();
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);
  const staticPaths = [
    "",
    "/catalog",
    "/skills",
    "/sitemap",
    ...legalDocuments.map((document) => `/legal/${document.slug}`),
  ];

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, origin).toString(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...categories.flatMap((category) => [
      {
        url: new URL(catalogHref({ category: category.slug }), origin).toString(),
        changeFrequency: "weekly" as const,
        priority: 0.6,
      },
      ...category.subcategories.map((subcategory) => ({
        url: new URL(
          catalogHref({
            category: category.slug,
            subcategory: subcategory.slug,
          }),
          origin,
        ).toString(),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ]),
    ...products.map((product) => ({
      url: new URL(`/products/${product.slug}`, origin).toString(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
