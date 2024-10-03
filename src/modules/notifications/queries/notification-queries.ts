import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotifications } from "../api/notifications-api";

export function useNotifications({ criteria }: ConfigWithCriteria = {}) {
  const queryClient = useQueryClient();
  const key = ["notifications", criteria] as const;

  const invalidateQuery = () => {
    queryClient.invalidateQueries({ queryKey: key });
  };

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getNotifications({ criteria }),
      refetchOnWindowFocus: false,
    }),
    { key, invalidateQuery },
  ] as const;
}
