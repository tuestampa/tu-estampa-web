import { z } from "zod";

export const quoteShippingCostSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("pickup"),
    storeId: z.string().uuid("Ingresa un id válido"),
  }),
  z.object({
    type: z.literal("shipping"),
    postalCode: z.string().min(4, "Ingresa un código postal válido"),
    provinceId: z.string().min(1, "Ingresa la provincia"),
    productIds: z
      .array(z.string().uuid("Ingresa un id válido"))
      .min(1, "Ingrese los productos"),
  }),
]);

export type QuoteShippingCostSchema = z.infer<typeof quoteShippingCostSchema>;
