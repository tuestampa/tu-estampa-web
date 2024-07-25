import { useQuery } from "@tanstack/react-query";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { getAddresses } from "../api/address";
import { totalPagesForPaginatedResult } from "@/modules/shared/lib";

export function useAddressesQuery({ criteria }: ConfigWithCriteria = {}) {
  const key = ["addresses", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: async () => {
        const res = await getAddresses({ criteria });

        return {
          ...res,
          totalPages: totalPagesForPaginatedResult(res, criteria),
        };
      },
    }),
    key,
  ] as const;
}
