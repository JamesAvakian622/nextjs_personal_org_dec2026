"use client";

import posthog from "posthog-js";
import { useState } from "react";

import { useCart } from "@/components/cart-provider";

export function AddToCart({
  slug,
  title,
  price,
  categorySlug,
  compact = false,
}: {
  slug: string;
  title: string;
  price: number;
  categorySlug: string;
  compact?: boolean;
}) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function add() {
    addItem({ slug, title, price, categorySlug }, qty);
    posthog.capture("product_added_to_cart", {
      product_sku: slug,
      product_category: categorySlug,
      quantity: qty,
      unit_price: price,
      source: compact ? "catalog" : "product_detail",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={add}
        className="border border-ink px-3 py-2 text-xs tracking-[0.14em] uppercase hover:bg-action hover:text-on-action"
      >
        {added ? "Added" : "Add"}
      </button>
    );
  }

  return (
    <div className="mt-6 flex items-center gap-3">
      <label className="text-xs tracking-[0.14em] uppercase text-muted" htmlFor={`qty-${slug}`}>
        Qty
      </label>
      <input
        id={`qty-${slug}`}
        type="number"
        min={1}
        max={10}
        value={qty}
        onChange={(event) => setQty(Number(event.target.value) || 1)}
        className="w-16 border border-line bg-paper px-2 py-2 text-sm"
      />
      <button
        type="button"
        onClick={add}
        className="bg-action px-5 py-2.5 text-sm tracking-[0.14em] text-on-action uppercase"
      >
        {added ? "Added to cart" : "Add to cart"}
      </button>
    </div>
  );
}
