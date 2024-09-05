import { z } from "zod";

export const quoteShippingCostSchema = z.object({
  postalCode: z.string().min(4, "Ingresa un código postal válido"),
  provinceId: z.string().min(1, "Ingresa la provincia"),
  productIds: z
    .array(z.string().uuid("Ingresa un id válido"))
    .min(1, "Ingrese los productos"),
  storeId: z.string().uuid("Ingresa un id válido"),
});

export type QuoteShippingCostSchema = z.infer<typeof quoteShippingCostSchema>;

export const quotePickupCostSchema = z.object({
  storeId: z.string().uuid("Ingresa un id válido"),
});

export type QuotePickupCostSchema = z.infer<typeof quotePickupCostSchema>;
