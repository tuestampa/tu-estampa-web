import { z } from "zod";
import { DPDNotConfigured } from "./dpd-not-configured";
import { InvalidOptions } from "./invalid-options";
import { InvalidResponse } from "./invalid-response";
import { PostalCodeWithoutCoverage } from "./postal-code-without-coverage";
import { ShippingProviderUnavailableError } from "./shipping-provider-unavailable-error";

export const ShippingProviderError = z.discriminatedUnion("_tag", [
  ShippingProviderUnavailableError,
  InvalidResponse,
  DPDNotConfigured,
  InvalidOptions,
  PostalCodeWithoutCoverage,
]);
