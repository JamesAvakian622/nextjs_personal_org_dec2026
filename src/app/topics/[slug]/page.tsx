import Link from "next/link";
import { notFound } from "next/navigation";

import { RelatedTextWindow } from "@/components/related-text-window";
import { TopicCalendar } from "@/components/topic-calendar";
import { categoryBySlug } from "@/lib/catalog-data";
import { organizerPages as seedPages } from "@/lib/organizer-pages";
import {
  getAppointments,
  getDataSource,
  getOrganizerPage,
  getPageRelatedNote,
} from "@/lib/store";

export function generateStaticParams() {
  return seedPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const page = await getOrganizerPage(slug);
  return {
    title: page?.pageTitle ?? "Topic",
    description: page?.description,
    alternates: { canonical: `/topics/${slug}` },
  };
}

export default async function TopicPage({
  params,
}: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const [page, homeAppointments, businessAppointments, relatedNote, source] =
    await Promise.all([
      getOrganizerPage(slug),
      getAppointments("home"),
      getAppointments("business"),
      getPageRelatedNote(slug),
      getDataSource(),
    ]);
  if (!page) notFound();

  const category = categoryBySlug(page.categorySlug);
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <p className="text-sm text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span> / </span>
        {category ? (
          <>
            <span>{category.name}</span>
            <span> / </span>
          </>
        ) : null}
        <span>{page.title}</span>
      </p>

      <p className="mt-6 text-xs tracking-[0.18em] text-stamp uppercase">
        Topic page · {source === "mongodb" ? "MongoDB" : "seed"}
      </p>
      <h1 className="mt-2 font-display text-5xl">{page.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">{page.description}</p>

      <section className="mt-10 border border-line px-5 py-6">
        <p className="text-xs tracking-[0.18em] text-brass uppercase">Client prompt</p>
        <p className="mt-3 font-display text-2xl leading-snug text-ink">
          {page.clientPrompt}
        </p>
        <p className="mt-2 text-xs text-muted">Page title stored as: {page.pageTitle}</p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-3xl">Page detail</h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{page.detail}</p>
      </section>

      <div className="mt-10">
        <RelatedTextWindow
          pageSlug={page.slug}
          pageTitle={page.pageTitle}
          clientPrompt={page.clientPrompt}
          initialBody={relatedNote?.body ?? ""}
        />
      </div>

      <div className="mt-10">
        <TopicCalendar
          pageSlug={page.slug}
          homeAppointments={homeAppointments}
          businessAppointments={businessAppointments}
          year={year}
          month={month}
        />
      </div>
    </div>
  );
}
