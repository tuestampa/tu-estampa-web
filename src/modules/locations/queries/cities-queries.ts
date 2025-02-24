import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery } from "@tanstack/react-query";
import { getCities } from "../api/cities-api";

export function useCitiesQuery({ criteria }: ConfigWithCriteria) {
  const key = ["cities", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getCities({ criteria }),
      refetchOnWindowFocus: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
    }),
    key,
  ] as const;
}
