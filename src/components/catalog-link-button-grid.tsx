import Link from "next/link";

import type { Subcategory } from "@/lib/types";

export function CatalogLinkButtonGrid({
  links,
  onNavigate,
  compact = false,
}: {
  links: Array<Pick<Subcategory, "slug" | "name">>;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`grid gap-2 ${
        compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
      }`}
    >
      {links.map((link) => (
        <Link
          key={link.slug}
          href={`/topics/${link.slug}`}
          prefetch={true}
          onClick={onNavigate}
          className={`border border-line bg-paper text-center font-bold text-ink transition hover:border-action hover:bg-action hover:text-on-action focus-visible:border-action focus-visible:bg-action focus-visible:text-on-action focus-visible:outline-none ${
            compact
              ? "px-2 py-2 text-[11px] leading-4 tracking-[0.04em]"
              : "px-3 py-3 text-sm tracking-[0.04em]"
          }`}
        >
          {link.name}
        </Link>
      ))}
    </div>
  );
}
