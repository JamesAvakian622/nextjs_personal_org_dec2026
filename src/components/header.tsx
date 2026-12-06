"use client";

import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { useEffect, useState } from "react";

import { useCart } from "@/components/cart-provider";
import { MegaMenu } from "@/components/mega-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { catalogHref } from "@/lib/href";
import type { CatalogFilter, Category } from "@/lib/types";

export function Header({
  categories,
  filter,
}: {
  categories: Category[];
  filter: CatalogFilter;
}) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <Link href="/" className="font-display text-2xl tracking-tight" onClick={() => setOpen(false)}>
          My Personal Organizer
        </Link>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="text-sm tracking-[0.16em] uppercase"
        >
          Catalog
        </button>
        <Link
          href={catalogHref(filter)}
          className="hidden text-sm text-muted sm:inline"
          onClick={() => setOpen(false)}
        >
          All parts
        </Link>
        <Link href="/skills" className="hidden text-sm text-muted md:inline" onClick={() => setOpen(false)}>
          Skills
        </Link>
        <Link
          href="/sitemap"
          className="hidden text-sm text-muted lg:inline"
          onClick={() => setOpen(false)}
        >
          Site map
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <ThemeToggle />
          <Link
            href="/calendar/home"
            className="border border-line px-3 py-1.5 text-sm tracking-[0.14em] uppercase hover:border-ink"
            onClick={() => setOpen(false)}
          >
            Calendar
          </Link>
          <Link href="/cart" className="text-sm tracking-[0.14em] uppercase" onClick={() => setOpen(false)}>
            Cart {count > 0 ? count : ""}
          </Link>
          <Show when="signed-out">
            <Link href="/sign-in" className="text-sm tracking-[0.14em] uppercase">
              Sign in
            </Link>
          </Show>
          <Show when="signed-in">
            <Link href="/account/orders" className="hidden text-sm sm:inline" onClick={() => setOpen(false)}>
              Orders
            </Link>
            <UserButton />
          </Show>
        </div>
      </div>
      {open && (
        <>
          <button
            type="button"
            aria-label="Close catalog"
            className="fixed inset-0 z-30 bg-ink/20"
            onClick={() => setOpen(false)}
          />
          <MegaMenu categories={categories} filter={filter} onNavigate={() => setOpen(false)} />
        </>
      )}
    </header>
  );
}
