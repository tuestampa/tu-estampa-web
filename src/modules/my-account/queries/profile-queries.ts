import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api/profile-api";

export function useProfileQuery(
  config: { accessToken?: string; enabled?: boolean } = {}
) {
  const key = ["profile"] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getProfile(config.accessToken),
      refetchInterval: 0,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
      enabled: config.enabled,
    }),
    key,
  ] as const;
}
