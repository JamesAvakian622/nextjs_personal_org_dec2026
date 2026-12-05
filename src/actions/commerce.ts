"use server";

import { SeverityNumber } from "@opentelemetry/api-logs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { posthogLogger } from "../../instrumentation";
import { readCart, placeOrderForUser, writeCart } from "@/lib/store";
import type { CartLine } from "@/lib/types";

async function requireUser() {
  const { isAuthenticated, userId } = await auth();
  if (!isAuthenticated || !userId) return null;
  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress ?? null;
  return { userId, email };
}

function parseLines(raw: unknown): CartLine[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((line) => {
    if (!line || typeof line !== "object") return [];
    const slug = "slug" in line && typeof line.slug === "string" ? line.slug : "";
    const qty = "qty" in line && typeof line.qty === "number" ? line.qty : 0;
    if (!slug) return [];
    return [{ slug, qty }];
  });
}

export async function getCartAction(): Promise<CartLine[]> {
  const session = await requireUser();
  if (!session) return [];
  return readCart(session.userId);
}

export async function saveCartAction(lines: CartLine[]) {
  const session = await requireUser();
  if (!session) return;
  await writeCart(session.userId, session.email, lines);
}

export async function placeOrderAction(formData: FormData) {
  const session = await requireUser();
  if (!session) {
    redirect("/sign-in?redirect_url=/cart");
  }

  const raw = formData.get("items");
  let parsed: unknown = [];
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      redirect("/cart?error=unreadable");
    }
  }

  try {
    const order = await placeOrderForUser(
      session.userId,
      session.email,
      parseLines(parsed),
    );
    posthogLogger?.emit({
      body: "Order placed",
      severityNumber: SeverityNumber.INFO,
      attributes: {
        order_line_count: order.items.length,
        order_total: order.total,
        order_storage: order.id.startsWith("local-") ? "memory" : "mongodb",
      },
    });
  } catch {
    posthogLogger?.emit({
      body: "Order placement failed",
      severityNumber: SeverityNumber.ERROR,
      attributes: { failure_stage: "order_persistence" },
    });
    redirect("/cart?error=unavailable");
  }

  redirect("/account/orders");
}
