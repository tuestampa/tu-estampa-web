import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery } from "@tanstack/react-query";
import { getHelps } from "../api/help";

export function useHelpsQuery({
  criteria,
  enabled,
}: ConfigWithCriteria<{ enabled?: boolean }> = {}) {
  const key = ["helps", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getHelps({ criteria }),
      enabled,
    }),
    key,
  ] as const;
}
