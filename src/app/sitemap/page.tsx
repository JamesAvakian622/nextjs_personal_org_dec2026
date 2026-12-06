import Link from "next/link";

import { catalogHref } from "@/lib/href";
import { legalDocuments } from "@/lib/legal";
import {
  getAllProducts,
  getCategories,
  getOrganizerPages,
} from "@/lib/store";

export const metadata = {
  title: "Site map",
  description:
    "Full site map for My Personal Organizer subjects, topic pages, calendars, and policies.",
  alternates: { canonical: "/sitemap" },
};

export default async function HtmlSitemapPage() {
  const [categories, products, topics] = await Promise.all([
    getCategories(),
    getAllProducts(),
    getOrganizerPages(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">
        Navigate My Personal Organizer
      </p>
      <h1 className="mt-2 font-display text-5xl">Site map</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Every subject, topic page, calendar, product, and policy route in one index.
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className="font-display text-2xl">Primary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-stamp">
                Home
              </Link>
            </li>
            <li>
              <Link href="/catalog" className="hover:text-stamp">
                Catalog
              </Link>
            </li>
            <li>
              <Link href="/calendar/home" className="hover:text-stamp">
                Home calendar
              </Link>
            </li>
            <li>
              <Link href="/calendar/business" className="hover:text-stamp">
                Business calendar
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-stamp">
                Cart
              </Link>
            </li>
            <li>
              <Link href="/account/orders" className="hover:text-stamp">
                Orders
              </Link>
            </li>
            <li>
              <Link href="/skills" className="hover:text-stamp">
                Skills
              </Link>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">Subjects</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={catalogHref({ category: category.slug })}
                  className="font-medium hover:text-stamp"
                >
                  {category.name}
                </Link>
                <p className="mt-1 text-xs text-muted">{category.blurb}</p>
                <ul className="mt-2 space-y-2 border-l border-line pl-3 text-muted">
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
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">Topic pages</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link href={`/topics/${topic.slug}`} className="hover:text-stamp">
                  {topic.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">Products</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className="hover:text-stamp">
                  {product.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">Legal</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {legalDocuments.map((document) => (
              <li key={document.slug}>
                <Link href={`/legal/${document.slug}`} className="hover:text-stamp">
                  {document.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
