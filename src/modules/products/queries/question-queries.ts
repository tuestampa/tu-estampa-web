import { useQuery } from "@tanstack/react-query";
import {
  getProductQuestions,
  GetProductQuestionsConfig,
} from "../api/questions-api";
import { totalPagesForPaginatedResult } from "@/modules/shared/lib";

export function useProductQuestionsQuery(config: GetProductQuestionsConfig) {
  const key = ["questions", config] as const;

  return [
    key,
    useQuery({
      queryKey: key,
      queryFn: async () => {
        const res = await getProductQuestions(config);

        return {
          ...res,
          totalPages: totalPagesForPaginatedResult(res, config.criteria),
        };
      },
    }),
  ] as const;
}
export type UseProductQuestionsQuery = ReturnType<
  typeof useProductQuestionsQuery
>;

export type UseProductQuestionsQueryKey = UseProductQuestionsQuery[0];

export type UseProductQuestionsQueryData = UseProductQuestionsQuery[1]["data"];
