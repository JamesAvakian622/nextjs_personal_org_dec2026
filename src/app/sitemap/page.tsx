import Link from "next/link";

import { catalogHref } from "@/lib/href";
import { legalDocuments } from "@/lib/legal";
import { getCategories, getAllProducts } from "@/lib/store";

export const metadata = {
  title: "Site map",
  description: "Browse the My Personal Organizer storefront, catalog, policies, and project pages.",
  alternates: { canonical: "/sitemap" },
};

export default async function HtmlSitemapPage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <p className="text-xs tracking-[0.18em] text-stamp uppercase">Navigate My Personal Organizer</p>
      <h1 className="mt-2 font-display text-5xl">Site map</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className="font-display text-2xl">Store</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="/" className="hover:text-stamp">Home</Link></li>
            <li><Link href="/catalog" className="hover:text-stamp">All parts</Link></li>
            <li><Link href="/cart" className="hover:text-stamp">Cart</Link></li>
            <li><Link href="/account/orders" className="hover:text-stamp">Orders</Link></li>
            <li><Link href="/skills" className="hover:text-stamp">Skills</Link></li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-2xl">Catalog</h2>
          <ul className="mt-4 space-y-4 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={catalogHref({ category: category.slug })}
                  className="font-medium hover:text-stamp"
                >
                  {category.name}
                </Link>
                <ul className="mt-2 space-y-2 border-l border-line pl-3 text-muted">
                  {category.subcategories.map((subcategory) => (
                    <li key={subcategory.slug}>
                      <Link
                        href={catalogHref({
                          category: category.slug,
                          subcategory: subcategory.slug,
                        })}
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
