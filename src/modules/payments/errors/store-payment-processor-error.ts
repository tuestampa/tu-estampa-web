import { z } from "zod";
import { InvalidProviderResponse } from "./invalid-provider-response";
import { PaymentProcessorNotConfiguredForStore } from "./payment-processor-not-configured-for-store";
import { ProviderUnavailable } from "./provider-unavailable";

export const StorePaymentProcessorError = z.discriminatedUnion("_tag", [
  PaymentProcessorNotConfiguredForStore,
  InvalidProviderResponse,
  ProviderUnavailable,
]);
