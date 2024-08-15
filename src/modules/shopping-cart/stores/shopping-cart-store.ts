import {
  defaultShoppingCartValues,
  ShoppingCartSchema,
} from "../zod-schemas/shopping-cart-schemas";
import { create } from "zustand";

export interface ShoppingCartState {
  // incrementQuantity: (by: number) => void;
  // decrementQuantity: (by: number) => void;
  shoppingCart: ShoppingCartSchema;
  initiated: boolean;
  init: (data: ShoppingCartSchema) => void;
}

export const useShoppingCartStore = create<ShoppingCartState>((set) => ({
  shoppingCart: defaultShoppingCartValues(),
  initiated: false,
  init: (data) => set({ shoppingCart: data, initiated: true }),
}));

// export const useShoppingCartStore = create<ShoppingCartState>()(
//   persist(
//     (set) => ({
//       shoppingCart: defaultShoppingCartValues(),
//       initiated: false,
//       init: (data) => set({ shoppingCart: data, initiated: true }),
//     }),
//     { name: "shopping-cart-store" }
//   )
// );
