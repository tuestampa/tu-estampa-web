import { z } from "zod";

export const checkoutV2Response = z.object({
  order: z.object({
    id: z.string().uuid("Ingresa un id válido"),
    orderNumber: z.string().min(1, "Ingresa un numero de orden"),
  }),
  payment: z.object({
    id: z.string().uuid("Ingresa un id válido"),
  }),
  mercadoPagoPreference: z
    .object({
      id: z.string().min(1, "Ingresa un id valido"),
      initPoint: z.string().url("Ingresa un url valido"),
    })
    .optional(),
});
export type CheckoutV2Response = z.infer<typeof checkoutV2Response>;
