import { useQuery } from "@tanstack/react-query";
import {
  QuotePickupCostSchema,
  QuoteShippingCostSchema,
} from "../zod-schemas/shipping-zod-schemas";
import {
  getOneShipping,
  getPickupQuotation,
  getShippingQuotations,
  getShippings,
} from "../api/shipping-api";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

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

export function useShippingsQuery({
  criteria,
  onSuccess,
}: ConfigWithCriteria<{
  onSuccess?: (response: Awaited<ReturnType<typeof getShippings>>) => void;
}> = {}) {
  const key = ["shippings", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: async () => {
        const res = await getShippings({ criteria });

        onSuccess?.(res);

        return res;
      },
      refetchOnWindowFocus: false,
    }),
    key,
  ] as const;
}

export function useShippingDetailsQuery(id: string) {
  const key = ["shippings", id] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () =>
        getOneShipping(id).catch((error) => {
          if (error.response?.status === 404) {
            return null;
          }

          throw error;
        }),
      refetchOnWindowFocus: false,
    }),
  ];
}
