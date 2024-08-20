import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery } from "@tanstack/react-query";
import { getHelp } from "../api/help";

export function useHelpQuery({ criteria }: ConfigWithCriteria = {}) {
  const key = ["helps", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getHelp({ criteria }),
    }),
    key,
  ] as const;
}
