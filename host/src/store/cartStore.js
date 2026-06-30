import { create } from "zustand";

/**
 * The cart store is the contract between micro-frontends.
 *
 * It lives in the host and is exposed via Module Federation as `host/cartStore`.
 * Because `zustand` is configured as a shared singleton, the product and cart
 * remotes import THIS exact instance — so an "Add to cart" in the product MFE
 * updates the cart MFE and the header count in real time, with no prop drilling
 * and no cross-app event wiring.
 */
export const useCartStore = create((set) => ({
  items: [],

  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...product, qty: 1 }] };
    }),

  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

  updateQty: (id, qty) =>
    set((state) => ({
      items:
        qty <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    })),

  clear: () => set({ items: [] }),
}));

// Derived selectors keep computation out of components and re-renders cheap.
export const selectCount = (s) => s.items.reduce((n, i) => n + i.qty, 0);
export const selectSubtotal = (s) =>
  s.items.reduce((sum, i) => sum + i.price * i.qty, 0);
