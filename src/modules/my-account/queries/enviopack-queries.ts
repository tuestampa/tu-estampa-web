import { useQuery } from "@tanstack/react-query";
import { getEnviopackCredentials } from "../api/enviopack-api";

export function useEnviopackCredentials() {
  const key = ["enviopackCredentials"] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getEnviopackCredentials(),
    }),
    key,
  ] as const;
}
