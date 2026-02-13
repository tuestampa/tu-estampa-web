import { z } from "zod";

export const ShoppingCartStatus = z.enum(["active", "completed", "abandoned"]);

export type ShoppingCartStatus = z.infer<typeof ShoppingCartStatus>;
