import { z } from "zod";

export const PaymentProcessorNotConfiguredForStore = z.object({
  _tag: z.literal("src/payments/errors/PaymentProcessorNotConfiguredForStore"),
});
