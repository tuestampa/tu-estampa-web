import { useQuery } from "@tanstack/react-query";
import { getStoreDetails } from "../api/stores-api";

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
