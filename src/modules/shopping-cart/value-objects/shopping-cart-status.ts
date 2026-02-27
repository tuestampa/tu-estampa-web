import { z } from "zod";

export const ShoppingCartStatus = z.enum([
  "active",
  "completed",
  "abandoned",
  "payment_failed",
]);

export type ShoppingCartStatus = z.infer<typeof ShoppingCartStatus>;
