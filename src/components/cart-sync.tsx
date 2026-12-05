"use client";

import { useEffect, useRef } from "react";

import { getCartAction } from "@/actions/commerce";
import { useCart } from "@/components/cart-provider";

export function CartSync() {
  const { replaceLines, ready } = useCart();
  const replaceRef = useRef(replaceLines);

  useEffect(() => {
    replaceRef.current = replaceLines;
  }, [replaceLines]);

  useEffect(() => {
    if (!ready) return;
    let cancel = false;
    void getCartAction().then((lines) => {
      if (!cancel) replaceRef.current(lines);
    });
    return () => {
      cancel = true;
    };
  }, [ready]);

  return null;
}
