import { useQuery } from "@tanstack/react-query";
import { getOneOrder, getOrders } from "../api/orders";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export function getOrdersQuery({
  criteria,
  onSuccess,
}: ConfigWithCriteria<{
  onSuccess?: (response: Awaited<ReturnType<typeof getOrders>>) => void;
}> = {}) {
  return useQuery({
    queryKey: ["orders", criteria],
    queryFn: async () => {
      const res = await getOrders({ criteria });

      onSuccess?.(res);

      return res;
    },
  });
}

export function useOneOrderQuery(orderId: string) {
  const key = ["orders", orderId] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getOneOrder(orderId),
    }),
    key,
  ] as const;
}
