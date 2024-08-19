import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPaymentMethods } from "../api/payment-methods-api";

export function usePaymentMethods({ criteria }: ConfigWithCriteria = {}) {
  const queryClient = useQueryClient();

  const key = ["paymentMethods", criteria] as const;

  const resetQuery = () => {
    queryClient.invalidateQueries({ queryKey: key });
  };

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getPaymentMethods({ criteria }),
    }),
    { key, resetQuery },
  ] as const;
}
