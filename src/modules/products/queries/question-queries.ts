import { useQuery } from "@tanstack/react-query";
import {
  getProductQuestions,
  GetProductQuestionsConfig,
} from "../api/questions-api";
import { totalPagesForPaginatedResult } from "@/modules/shared/lib";

export function getProductQuestionsQuery(config: GetProductQuestionsConfig) {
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
export type GetProductQuestionsQuery = ReturnType<
  typeof getProductQuestionsQuery
>;

export type GetProductQuestionsQueryKey = GetProductQuestionsQuery[0];

export type GetProductQuestionsQueryData = GetProductQuestionsQuery[1]["data"];
