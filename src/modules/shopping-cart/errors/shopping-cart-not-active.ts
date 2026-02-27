import { ShoppingCartId } from "@/modules/shopping-cart/value-objects/shopping-cart-id";
import { z } from "zod";

export const ShoppingCartNotActive = z.object({
  _tag: z.literal("src/shopping-cart/errors/ShoppingCartNotActive"),
  message: z.string().optional().default("Carrito no activo"),
  shoppingCartId: ShoppingCartId.optional(),
});
