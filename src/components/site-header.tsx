"use client";

import { useSearchParams } from "next/navigation";

import { Header } from "@/components/header";
import { readFilter } from "@/lib/href";
import type { Category } from "@/lib/types";

export function SiteHeader({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const filter = readFilter({
    category: searchParams.get("category") ?? undefined,
    subcategory: searchParams.get("subcategory") ?? undefined,
    model: searchParams.get("model") ?? undefined,
  });

  return <Header categories={categories} filter={filter} />;
}
