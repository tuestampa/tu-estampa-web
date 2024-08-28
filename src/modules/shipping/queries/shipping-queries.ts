import { useQuery } from "@tanstack/react-query";
import { QuoteShippingCostSchema } from "../zod-schemas/shipping-zod-schemas";
import { getShippingQuotations } from "../api/shipping-api";

export function useShippingQuotationsQuery({
  enabled = true,
  ...params
}: QuoteShippingCostSchema & { enabled?: boolean }) {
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
      enabled,
    }),
    key,
  ] as const;
}
