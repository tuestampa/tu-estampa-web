import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { useQuery } from "@tanstack/react-query";
import { getHelpCategories } from "../api/help";

export function useHelpCategoriesQuery({ criteria }: ConfigWithCriteria = {}) {
  const key = ["helpCategories", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getHelpCategories({ criteria }),
    }),
    key,
  ] as const;
}
