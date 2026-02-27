import { ShoppingCartId } from "@/modules/shopping-cart/value-objects/shopping-cart-id";
import { z } from "zod";

export const ShoppingCartNotFound = z.object({
  _tag: z.literal("src/shopping-cart/errors/ShoppingCartNotFound"),
  message: z.string().optional().default("Carrito no encontrado"),
  shoppingCartId: ShoppingCartId.optional(),
});
