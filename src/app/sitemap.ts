import type { MetadataRoute } from "next";

import { catalogHref } from "@/lib/href";
import { legalDocuments } from "@/lib/legal";
import { getSiteUrl } from "@/lib/site";
import { getCategories, getAllProducts, getOrganizerPages } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl();
  const [categories, products, topics] = await Promise.all([
    getCategories(),
    getAllProducts(),
    getOrganizerPages(),
  ]);
  const staticPaths = [
    "",
    "/catalog",
    "/skills",
    "/sitemap",
    "/calendar/home",
    "/calendar/business",
    ...legalDocuments.map((document) => `/legal/${document.slug}`),
  ];

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, origin).toString(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...categories.map((category) => ({
      url: new URL(catalogHref({ category: category.slug }), origin).toString(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...topics.map((topic) => ({
      url: new URL(`/topics/${topic.slug}`, origin).toString(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...products.map((product) => ({
      url: new URL(`/products/${product.slug}`, origin).toString(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
