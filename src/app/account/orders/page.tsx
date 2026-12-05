import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";

import { CartSync } from "@/components/cart-sync";
import { formatMoney } from "@/lib/money";
import { listOrders } from "@/lib/store";

export const metadata = {
  title: "Orders",
  description: "View your My Personal Organizer order history.",
  alternates: { canonical: "/account/orders" },
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-sm text-muted">Loading orders…</p>}>
      <Orders />
    </Suspense>
  );
}

async function Orders() {
  const { isAuthenticated, userId } = await auth();
  if (!isAuthenticated || !userId) {
    return <p className="px-6 py-16">Sign in to see orders.</p>;
  }

  const orders = await listOrders(userId);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <CartSync />
      <h1 className="font-display text-5xl">Orders</h1>
      <p className="mt-3 text-sm text-muted">Tied to your Clerk user, stored with the catalog.</p>
      {orders.length === 0 ? (
        <p className="mt-8 text-muted">No orders yet.</p>
      ) : (
        <ul className="mt-8 space-y-6">
          {orders.map((order) => (
            <li key={order.id} className="border border-line bg-paper-2 px-5 py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs tracking-[0.14em] uppercase text-muted">
                  {new Date(order.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
                <p className="font-display text-2xl">{formatMoney(order.total)}</p>
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {order.items.map((item) => (
                  <li key={item.slug} className="flex justify-between gap-4">
                    <span>
                      {item.title} × {item.qty}
                    </span>
                    <span>{formatMoney(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
