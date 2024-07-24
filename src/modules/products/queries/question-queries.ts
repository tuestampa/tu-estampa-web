import { useQuery } from "@tanstack/react-query";
import {
  getProductQuestions,
  GetProductQuestionsConfig,
} from "../api/questions-api";
import { totalPagesForPaginatedResult } from "@/modules/shared/lib";

export function getProductQuestionsQuery(config: GetProductQuestionsConfig) {
  return useQuery({
    queryKey: ["questions", config],
    queryFn: async () => {
      const res = await getProductQuestions(config);

      return {
        ...res,
        totalPages: totalPagesForPaginatedResult(res, config.criteria),
      };
    },
  });
}
