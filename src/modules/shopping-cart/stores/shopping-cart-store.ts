import { ShoppingCartSchema } from "../zod-schemas/shopping-cart-schemas";

export interface ShoppingCartState {
  item: ShoppingCartSchema;
  incrementQuantity: (by: number) => void;
  decrementQuantity: (by: number) => void;
}
