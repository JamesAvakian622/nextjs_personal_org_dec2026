import Link from "next/link";
import { notFound } from "next/navigation";

import { getLegalDocument, legalDocuments } from "@/lib/legal";

export function generateStaticParams() {
  return legalDocuments.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const document = getLegalDocument(slug);
  if (!document) return { title: "Legal information" };

  return {
    title: document.title,
    description: document.description,
    alternates: { canonical: `/legal/${document.slug}` },
  };
}

export default async function LegalPage({
  params,
}: PageProps<"/legal/[slug]">) {
  const { slug } = await params;
  const document = getLegalDocument(slug);
  if (!document) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">My Personal Organizer policies</p>
      <h1 className="mt-3 font-display text-5xl">{document.title}</h1>
      <p className="mt-4 text-muted">{document.description}</p>
      <p className="mt-6 border border-line bg-paper-2 p-4 text-sm leading-6 text-muted">
        These policies are drafts for this demonstration storefront. Have them
        reviewed and update them for your business, payment, fulfillment, and
        applicable laws before accepting real customer orders.
      </p>
      <div className="mt-10 space-y-8">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl">{section.heading}</h2>
            <p className="mt-3 leading-7 text-muted">{section.body}</p>
          </section>
        ))}
      </div>
      <nav aria-label="Other legal documents" className="mt-12 border-t border-line pt-6">
        <p className="text-xs tracking-[0.16em] uppercase text-muted">Other documents</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm">
          {legalDocuments.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/legal/${item.slug}`} className="underline underline-offset-4 hover:text-stamp">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
