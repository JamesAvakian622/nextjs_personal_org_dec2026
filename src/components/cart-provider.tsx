"use client";

import { useUser } from "@clerk/nextjs";
import posthog from "posthog-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { getCartAction, saveCartAction } from "@/actions/commerce";

const storageKey = "meridian-cart";

export type CartItem = {
  slug: string;
  title: string;
  price: number;
  qty: number;
  categorySlug: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  ready: boolean;
  signedIn: boolean;
  setAuth: (signedIn: boolean) => void;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  replaceLines: (lines: { slug: string; qty: number }[]) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readLocal(): CartItem[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const dirty = useRef(false);
  const setAuth = useCallback((next: boolean) => {
    setSignedIn(next);
    setAuthReady(true);
  }, []);

  useEffect(() => {
    if (!authReady) return;
    let cancel = false;

    async function load() {
      await Promise.resolve();
      if (cancel) return;
      if (signedIn) {
        const local = readLocal();
        const server = await getCartAction();
        if (cancel) return;
        const uploadLocal = server.length === 0 && local.length > 0;
        const next = uploadLocal
          ? local
          : server.map((line) => {
              const known = local.find((item) => item.slug === line.slug);
              return {
                slug: line.slug,
                qty: line.qty,
                title: known?.title ?? line.slug,
                price: known?.price ?? 0,
                categorySlug: known?.categorySlug ?? "braking",
              };
            });
        if (uploadLocal) dirty.current = true;
        setItems(next);
      } else {
        setItems(readLocal());
      }
      if (!cancel) setReady(true);
    }

    void load();
    return () => {
      cancel = true;
    };
  }, [authReady, signedIn]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(storageKey, JSON.stringify(items));
    if (!signedIn || !dirty.current) return;
    const handle = window.setTimeout(() => {
      dirty.current = false;
      void saveCartAction(items.map((item) => ({ slug: item.slug, qty: item.qty })));
    }, 400);
    return () => window.clearTimeout(handle);
  }, [items, ready, signedIn]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const change = (update: (current: CartItem[]) => CartItem[]) => {
      dirty.current = true;
      setItems(update);
    };
    return {
      items,
      count,
      subtotal,
      ready,
      signedIn,
      setAuth,
      addItem: (item, qty = 1) => {
        change((current) => {
          const existing = current.find((line) => line.slug === item.slug);
          if (!existing) return [...current, { ...item, qty }];
          return current.map((line) =>
            line.slug === item.slug
              ? { ...line, qty: Math.min(10, line.qty + qty) }
              : line,
          );
        });
      },
      setQty: (slug, qty) => {
        change((current) =>
          qty <= 0
            ? current.filter((line) => line.slug !== slug)
            : current.map((line) =>
                line.slug === slug ? { ...line, qty: Math.min(10, qty) } : line,
              ),
        );
      },
      remove: (slug) => {
        change((current) => current.filter((line) => line.slug !== slug));
      },
      clear: () => change(() => []),
      replaceLines: (lines) => {
        setItems((current) =>
          lines.map((line) => {
            const known = current.find((item) => item.slug === line.slug);
            return {
              slug: line.slug,
              qty: line.qty,
              title: known?.title ?? line.slug,
              price: known?.price ?? 0,
              categorySlug: known?.categorySlug ?? "braking",
            };
          }),
        );
      },
    };
  }, [items, ready, signedIn, setAuth]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used within CartProvider");
  return value;
}

export function CartAuthBridge() {
  const { isLoaded, isSignedIn, user } = useUser();
  const { setAuth } = useCart();
  const identifiedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!isLoaded) return;

    if (!isSignedIn || !user?.id) {
      if (identifiedUserId.current) {
        posthog.reset();
        identifiedUserId.current = null;
      }
      return;
    }

    if (identifiedUserId.current === user.id) return;
    if (identifiedUserId.current) posthog.reset();

    // Clerk's immutable user ID is the distinct ID; contact details remain person properties.
    posthog.identify(user.id, {
      email: user.primaryEmailAddress?.emailAddress,
      name: user.fullName ?? undefined,
    });
    identifiedUserId.current = user.id;
  }, [
    isLoaded,
    isSignedIn,
    user?.id,
    user?.primaryEmailAddress?.emailAddress,
    user?.fullName,
  ]);

  useEffect(() => {
    if (!isLoaded) return;
    let cancel = false;
    void (async () => {
      await Promise.resolve();
      if (!cancel) setAuth(Boolean(isSignedIn));
    })();
    return () => {
      cancel = true;
    };
  }, [isLoaded, isSignedIn, setAuth]);

  return null;
}
