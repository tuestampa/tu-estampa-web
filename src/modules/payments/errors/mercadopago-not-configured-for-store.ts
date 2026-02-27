import { z } from "zod";

export const MercadopagoNotConfiguredForStore = z.object({
  _tag: z.literal("src/payments/errors/MercadopagoNotConfiguredForStore"),
});
