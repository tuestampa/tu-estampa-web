import { z } from "zod";

export const quoteShippingCostSchema = z.object({
  postalCode: z.string().min(4, "Ingresa un código postal válido"),
  provinceId: z.string().min(1, "Ingresa la provincia"),
  items: z
    .array(
      z.object({
        productId: z.string().uuid("Ingresa un id válido"),
        quantity: z.number().min(1),
        manufacturingDays: z.coerce
          .number({
            invalid_type_error: "Ingresa una cantidad de dias válida",
          })
          .min(1, "Los días de fabricación deben ser mayor a cero"),
      })
    )
    .min(1, "Ingrese los items"),
  storeId: z.string().uuid("Ingresa un id válido"),
});

export type QuoteShippingCostSchema = z.infer<typeof quoteShippingCostSchema>;

export const quotePickupCostSchema = z.object({
  storeId: z.string().uuid("Ingresa un id válido"),
});

export type QuotePickupCostSchema = z.infer<typeof quotePickupCostSchema>;

const addressSchema = z.object({
  street: z.string().min(1, "Ingresa la calle"),
  city: z.string().min(1, "Ingresa la ciudad"),
  state: z.string().min(1, "Ingresa el estado"),
  postalCode: z
    .string()
    .min(1, "Ingresa el codigo postal")
    .max(10, "El codigo postal no puede tener mas de 10 caracteres"),
  country: z.string().min(1, "Ingresa el pais"),
});

export const getShippingQuotationsSchema = z.object({
  from: addressSchema,
  to: addressSchema,
  items: z.array(
    z.object({ id: z.string().uuid(), quantity: z.number().min(1) })
  ),
});

export type GetShippingQuotationsSchema = z.infer<
  typeof getShippingQuotationsSchema
>;
