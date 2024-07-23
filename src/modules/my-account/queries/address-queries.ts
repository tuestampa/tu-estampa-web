import { useQuery } from "@tanstack/react-query";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { getAddresses } from "../api/address";

type GetAddressesQueryParams = {
  onSuccess?: (response: Awaited<ReturnType<typeof getAddresses>>) => void;
} & ConfigWithCriteria;

export function getAddressesQuery({
  onSuccess,
  criteria,
}: GetAddressesQueryParams = {}) {
  return useQuery({
    queryKey: ["addresses", criteria],
    queryFn: async () => {
      const res = await getAddresses({ criteria });

      onSuccess?.(res);

      return res;
    },
  });
}
