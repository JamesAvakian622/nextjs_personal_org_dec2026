"use client";

import { Show } from "@clerk/nextjs";
import Link from "next/link";

import { placeOrderAction } from "@/actions/commerce";
import { useCart } from "@/components/cart-provider";
import { formatMoney } from "@/lib/money";

const errors: Record<string, string> = {
  unavailable: "Those parts are no longer available. Review the cart and try again.",
  unreadable: "The cart could not be read. Add the parts again.",
};

export function CartView({ error }: { error?: string }) {
  const { items, setQty, remove, subtotal, ready } = useCart();
  const message = error ? errors[error] : undefined;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="font-display text-5xl">Cart</h1>
      {message && <p className="mt-4 text-sm text-stamp">{message}</p>}
      {!ready ? (
        <p className="mt-8 text-sm text-muted">Loading the cart…</p>
      ) : items.length === 0 ? (
        <p className="mt-8 text-muted">
          The cart is empty.{" "}
          <Link href="/catalog" className="text-stamp">
            Browse the catalog
          </Link>
          .
        </p>
      ) : (
        <div className="mt-8">
          <ul className="divide-y divide-line border-y border-line">
            {items.map((item) => (
              <li key={item.slug} className="flex flex-wrap items-center gap-4 py-4">
                <div className="min-w-0 flex-1">
                  <Link href={`/products/${item.slug}`} className="font-display text-2xl">
                    {item.title}
                  </Link>
                  <p className="text-sm text-muted">{formatMoney(item.price)}</p>
                </div>
                <label className="sr-only" htmlFor={`cart-${item.slug}`}>
                  Quantity for {item.title}
                </label>
                <input
                  id={`cart-${item.slug}`}
                  type="number"
                  min={1}
                  max={10}
                  value={item.qty}
                  onChange={(event) => setQty(item.slug, Number(event.target.value) || 1)}
                  className="w-16 border border-line bg-paper px-2 py-2 text-sm"
                />
                <p className="w-24 text-right text-sm">{formatMoney(item.price * item.qty)}</p>
                <button type="button" onClick={() => remove(item.slug)} className="text-xs uppercase tracking-wide text-muted">
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted">Subtotal</p>
            <p className="font-display text-3xl">{formatMoney(subtotal)}</p>
          </div>
          <Show when="signed-out">
            <Link
              href="/sign-in?redirect_url=/cart"
              className="mt-6 inline-block bg-action px-5 py-3 text-sm tracking-[0.14em] text-on-action uppercase"
            >
              Sign in to purchase
            </Link>
          </Show>
          <Show when="signed-in">
            <form action={placeOrderAction} className="mt-6">
              <input
                type="hidden"
                name="items"
                value={JSON.stringify(items.map((item) => ({ slug: item.slug, qty: item.qty })))}
              />
              <button
                type="submit"
                className="bg-stamp px-5 py-3 text-sm tracking-[0.14em] text-on-strong uppercase"
              >
                Purchase
              </button>
              <p className="mt-3 text-sm text-muted">
                The order is filed against your Clerk profile. Prices are read again from the catalog.
              </p>
            </form>
          </Show>
        </div>
      )}
    </div>
  );
}
