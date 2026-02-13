import { z } from "zod";

export const ShoppingCartId = z.string().uuid().brand("ShoppingCartId");

export type ShoppingCartId = z.infer<typeof ShoppingCartId>;
