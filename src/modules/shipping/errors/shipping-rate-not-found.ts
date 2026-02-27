import { z } from "zod";

export const ShippingRateNotFound = z.object({
  _tag: z.literal("src/shipping/errors/ShippingRateNotFound"),
  message: z
    .string()
    .optional()
    .default(
      "No se encontro una cotizacion para el carrier y servicio solicitados",
    ),
  carrierId: z.string().min(1),
  service: z.string().min(1),
});
