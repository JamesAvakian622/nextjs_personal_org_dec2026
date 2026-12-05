import Link from "next/link";
import { notFound } from "next/navigation";

import { getSectionBySlug, getModelsForSection, sections } from "@/lib/sections-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return sections.map((section) => ({
    slug: section.slug,
  }));
}

export default async function SectionPage({ params }: Props) {
  const { slug } = await params;
  const section = getSectionBySlug(slug);

  if (!section) {
    notFound();
  }

  const models = getModelsForSection(section.id);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted hover:text-ink"
        >
          ← Back to all sections
        </Link>
      </div>

      <div className="mb-12">
        <p className="text-xs tracking-[0.22em] text-stamp uppercase">{section.name}</p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
          Section {String(section.id).padStart(2, '0')}
        </h1>
        <p className="mt-4 text-xl text-muted">{section.description}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <div
            key={model.id}
            className="group border border-line bg-paper-2 transition-all hover:border-action hover:shadow-lg"
          >
            <div className="border-b border-line bg-pine p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs tracking-[0.16em] uppercase text-on-pine/70">
                  {model.kind}
                </span>
                <span className="text-sm text-on-pine/70">
                  Stock: {model.stock}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl text-on-pine">
                {model.name}
              </h2>
            </div>
            <div className="p-6">
              <p className="text-sm leading-relaxed text-muted">
                {model.blurb}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[0.16em] uppercase text-muted">Price</p>
                  <p className="mt-1 font-display text-2xl text-ink">
                    ${(model.price / 100).toFixed(2)}
                  </p>
                </div>
                <Link
                  href={`/sections/${slug}/${model.slug}`}
                  className="bg-action px-5 py-3 text-sm tracking-[0.16em] text-on-action uppercase transition-all hover:shadow-md"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
