import { useQuery } from "@tanstack/react-query";
import { getHomeData } from "../api/home-api";

export function useHomeDataQuery() {
  const key = ["home"] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getHomeData(),
    }),
    key,
  ] as const;
}
