import { z } from "zod";
import { InvalidProviderResponse } from "./invalid-provider-response";
import { MercadopagoNotConfiguredForStore } from "./mercadopago-not-configured-for-store";
import { ProviderUnavailable } from "./provider-unavailable";

export const StorePaymentProcessorError = z.discriminatedUnion("_tag", [
  MercadopagoNotConfiguredForStore,
  InvalidProviderResponse,
  ProviderUnavailable,
]);
