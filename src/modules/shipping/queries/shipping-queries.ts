import { useQuery } from "@tanstack/react-query";
import {
  QuotePickupCostSchema,
  QuoteShippingCostSchema,
} from "../zod-schemas/shipping-zod-schemas";
import { getPickupQuotation, getShippingQuotations } from "../api/shipping-api";

export function useShippingQuotationsQuery(params: QuoteShippingCostSchema) {
  const key = ["shippingQuotations", params] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getShippingQuotations(params),
      refetchInterval: false,
      refetchIntervalInBackground: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
    }),
    key,
  ] as const;
}

export function usePickupQuotationQuery(params: QuotePickupCostSchema) {
  const key = ["pickupQuotations", params] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getPickupQuotation(params),
      refetchInterval: false,
      refetchIntervalInBackground: false,
      refetchOnMount: false,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
    }),
    key,
  ] as const;
}
