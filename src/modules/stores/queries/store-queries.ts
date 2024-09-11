import { useQuery } from "@tanstack/react-query";
import { getStoreDetails, getStores } from "../api/stores-api";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { totalPagesForPaginatedResult } from "@/modules/shared/lib";

export function useStoresQuery({ criteria }: ConfigWithCriteria = {}) {
  const key = ["stores", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: async () => {
        const res = await getStores({ criteria });

        return {
          ...res,
          totalPages: totalPagesForPaginatedResult(res, criteria),
        };
      },
    }),
  ] as const;
}

export function useStoreDetailsQuery(id: string) {
  const key = ["storeDetails", id] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getStoreDetails(id),
    }),
    key,
  ] as const;
}
