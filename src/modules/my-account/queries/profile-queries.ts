import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api/profile-api";

export function useProfileQuery() {
  const key = ["profile"] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getProfile(),
      refetchInterval: 0,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
    }),
    key,
  ] as const;
}
