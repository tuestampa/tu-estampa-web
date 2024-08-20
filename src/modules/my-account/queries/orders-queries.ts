import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../api/orders";

export function getOrdersQuery({
  onSuccess,
}: {
  onSuccess?: (response: Awaited<ReturnType<typeof getOrders>>) => void;
} = {}) {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const res = await getOrders();

      onSuccess?.(res);

      return res;
    },
  });
}
