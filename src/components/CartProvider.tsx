"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product } from "@/lib/products";

// CartItem now only needs productId since quantity is always 1
export type CartItem = { productId: string };

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  getItemProduct: (productId: string) => Product | undefined;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "prime-digital-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(parsed)) return [];
      // Migrate old format with quantity to new format
      return parsed
        .filter(
          (item): item is { productId: string; quantity?: number } =>
            !!item &&
            typeof item.productId === "string" &&
            !!getProduct(item.productId),
        )
        .map(({ productId }) => ({ productId }));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: items.length,
      total: items.reduce(
        (sum, item) => sum + (getProduct(item.productId)?.price ?? 0),
        0,
      ),
      addItem: (productId) =>
        setItems((current) => {
          // Don't add if already in cart (digital products: one per customer)
          if (current.some((item) => item.productId === productId)) {
            return current;
          }
          return [...current, { productId }];
        }),
      removeItem: (productId) =>
        setItems((current) =>
          current.filter((item) => item.productId !== productId),
        ),
      clear: () => setItems([]),
      getItemProduct: getProduct,
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé dans CartProvider");
  return context;
}
