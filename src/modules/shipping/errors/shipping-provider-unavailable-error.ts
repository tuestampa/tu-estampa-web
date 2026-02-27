import { z } from "zod";

export const ShippingProviderUnavailableError = z.object({
  _tag: z.literal("src/shipping/errors/ShippingProviderUnavailableError"),
  cause: z.unknown().optional(),
});
