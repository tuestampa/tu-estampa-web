import {
  defaultShoppingCartValues,
  ShoppingCartSchema,
} from "../zod-schemas/shopping-cart-schemas";
import { create } from "zustand";

export interface ShoppingCartState {
  shoppingCart: ShoppingCartSchema;
  initiated: boolean;
  init: (data: ShoppingCartSchema) => void;
  updateShippingCost: (shippingCost: number) => void;
  reset: () => void;
}

export const useShoppingCartStore = create<ShoppingCartState>((set) => ({
  shoppingCart: defaultShoppingCartValues(),
  initiated: false,
  init: (data) => set({ shoppingCart: data, initiated: true }),
  updateShippingCost: (shippingCost) =>
    set((state) => ({ shoppingCart: { ...state.shoppingCart, shippingCost } })),
  reset: () =>
    set({ shoppingCart: defaultShoppingCartValues(), initiated: false }),
}));
