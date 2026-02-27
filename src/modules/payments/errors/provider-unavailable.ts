import { z } from "zod";

export const ProviderUnavailable = z.object({
  _tag: z.literal("src/payments/errors/ProviderUnavailable"),
  cause: z.unknown().optional(),
});
