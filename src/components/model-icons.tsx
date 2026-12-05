import Link from "next/link";

import { catalogHref } from "@/lib/href";
import type { CatalogFilter, VehicleModel } from "@/lib/types";

function Glyph({ kind }: { kind: string }) {
  if (kind === "Overland") {
    return (
      <path d="M4 14h16l-1.5-4.5h-13L4 14Zm2.2-6h11.6l-1-2.5H7.2L6.2 8ZM6 16.5a1.5 1.5 0 1 0 0.01 0ZM18 16.5a1.5 1.5 0 1 0 0.01 0Z" />
    );
  }
  if (kind === "Coupe") {
    return (
      <path d="M3 14c2-4 4.5-6 8-6h3c2.5 0 4 1.2 5.5 3.2L21 14H3Zm3.2 2.4a1.4 1.4 0 1 0 .01 0Zm9.6 0a1.4 1.4 0 1 0 .01 0Z" />
    );
  }
  if (kind === "EV") {
    return (
      <path d="M5 15h14v2H5v-2Zm1.5-2 1.2-3h9.6l1.2 3H6.5ZM8 16.8h2.2V19H8v-2.2Zm6 0H16.2V19H14v-2.2ZM11 6h2v3h-2V6Z" />
    );
  }
  return (
    <path d="M2 15h20v1.6H2V15Zm3-1.2 2.2-4.2h9.2l2.4 4.2H5Zm2.4 2.6h2.1V19H7.4v-2.6Zm7.2 0h2.1V19h-2.1v-2.6Z" />
  );
}

export function ModelIcons({
  models,
  filter,
}: {
  models: VehicleModel[];
  filter: CatalogFilter;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {models.map((model) => {
        const active = filter.model === model.slug;
        const href = catalogHref({
          category: filter.category,
          subcategory: filter.subcategory,
          model: active ? undefined : model.slug,
        });
        return (
          <Link
            key={model.slug}
            href={href}
            prefetch={true}
            aria-pressed={active}
            className={`flex items-center gap-3 border px-3 py-3 ${
              active ? "border-action bg-action text-on-action" : "border-line bg-paper-2 text-ink"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 shrink-0 fill-current"
              aria-hidden="true"
            >
              <Glyph kind={model.kind} />
            </svg>
            <span>
              <span className="block text-[11px] tracking-[0.16em] uppercase opacity-70">
                {model.kind}
              </span>
              <span className="block font-display text-xl leading-none">{model.name}</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
