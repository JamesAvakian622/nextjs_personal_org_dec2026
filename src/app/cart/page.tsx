import { Suspense } from "react";

import { CartView } from "@/components/cart-view";

export const metadata = {
  title: "Cart",
  description: "Review items in your My Personal Organizer cart.",
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: false },
};

export default function CartPage({ searchParams }: PageProps<"/cart">) {
  return (
    <Suspense fallback={<p className="px-6 py-16 text-sm text-muted">Loading the cart…</p>}>
      <CartGate searchParams={searchParams} />
    </Suspense>
  );
}

async function CartGate({
  searchParams,
}: {
  searchParams: PageProps<"/cart">["searchParams"];
}) {
  const params = await searchParams;
  const error = typeof params.error === "string" ? params.error : undefined;
  return <CartView error={error} />;
}
