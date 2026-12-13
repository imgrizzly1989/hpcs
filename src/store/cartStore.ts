"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Product } from "@/types";

interface CartState {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: () => number;
}

// Two parts shared each of these internal references in version 0 of the cart.
const legacyReferences: Record<string, string[]> = {
  "HPCS-CRTL-097": ["p-725", "p-689"],
  "HPCS-CRTL-098": ["p-726", "p-690"],
  "HPCS-CRTL-099": ["p-727", "p-691"],
  "HPCS-CRGR-013": ["p-734", "p-651"],
  "HPCS-CRGR-014": ["p-735", "p-692"],
  "HPCS-CRGR-015": ["p-776", "p-693"],
};

// Versions 0 and 1 could contain combustion-engine parts listed for the electric Atto 3.
const retiredSlugs = new Set([
  "bougies-allumage-atto-3",
  "kit-courroie-distribution-atto-3",
  "filtre-huile-atto-3",
  "filtre-air-moteur-atto-3",
]);

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      add: (p, qty = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === p.id);
          if (existing) {
            return {
              items: s.items.map((i) => (i.id === p.id ? { ...i, quantity: i.quantity + qty } : i)),
            };
          }
          return {
            items: [
              ...s.items,
              { id: p.id, slug: p.slug, name: p.name, price: p.price, image: p.image, reference: p.reference, quantity: qty },
            ],
          };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, qty) } : i)),
        })),
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
    }),
    {
      name: "hpcs-cart",
      version: 2,
      partialize: ({ items }) => ({ items }),
      migrate: (state, version) => {
        const { items: savedItems } = state as Pick<CartState, "items">;
        const items = savedItems.filter((item) => !retiredSlugs.has(item.slug));
        if (version !== 0) return { items };
        return {
          items: items.map((item) =>
            legacyReferences[item.reference]?.includes(item.id)
              ? { ...item, reference: `${item.reference}-P${item.id.slice(2)}` }
              : item
          ),
        };
      },
    }
  )
);
