import Link from "next/link";

import { FooterTopicAccordion } from "@/components/footer-topic-accordion";
import { getCategories } from "@/lib/store";

const legalLinks = [
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/shipping", label: "Shipping" },
  { href: "/legal/returns", label: "Returns" },
  { href: "/legal/cookies", label: "Cookies" },
];

export async function SiteFooter() {
  const categories = await getCategories();

  return (
    <footer className="mt-16 border-t border-line bg-paper-2">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-display text-2xl tracking-tight">
              My Personal Organizer
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
              Subjects, calendars, and topic pages in one place.
            </p>
            <p className="mt-6 text-xs text-muted">
              © {new Date().getFullYear()} My Personal Organizer. All rights reserved.
            </p>
          </div>

          <FooterTopicAccordion categories={categories} />

          <nav aria-label="Account and information">
            <h2 className="text-xs tracking-[0.16em] uppercase text-muted">Information</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/sitemap" className="hover:text-stamp">
                  Site map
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
                <Link href="/catalog" className="hover:text-stamp">
                  Catalog
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-stamp">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-stamp">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/sign-in" className="hover:text-stamp">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/account/orders" className="hover:text-stamp">
                  Orders
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h2 className="text-xs tracking-[0.16em] uppercase text-muted">Legal</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-stamp">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-line pt-5 text-xs text-muted">
          <p>Open a subject topic from the accordion, or browse the full site map.</p>
        </div>
      </div>
    </footer>
  );
}
