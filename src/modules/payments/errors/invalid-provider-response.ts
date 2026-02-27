import { z } from "zod";

export const InvalidProviderResponse = z.object({
  _tag: z.literal("src/payments/errors/InvalidProviderResponse"),
  cause: z.unknown().optional(),
});
