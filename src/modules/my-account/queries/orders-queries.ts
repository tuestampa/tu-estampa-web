import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../api/orders";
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
