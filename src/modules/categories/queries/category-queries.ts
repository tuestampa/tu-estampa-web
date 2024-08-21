import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../api/categories";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

type GetCategoriesQueryParams = {
  onSuccess?: (response: Awaited<ReturnType<typeof getCategories>>) => void;
} & ConfigWithCriteria;

export function useCategoriesQuery({
  onSuccess,
  criteria,
}: GetCategoriesQueryParams = {}) {
  return useQuery({
    queryKey: ["categories", criteria],
    queryFn: async () => {
      const res = await getCategories({ criteria });

      onSuccess?.(res);

      return res;
    },
  });
}
