import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { Question } from "../dtos/question-dtos";
import axios from "@/modules/shared/components/axios";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export type GetProductQuestionsConfig = ConfigWithCriteria<{
  productId: string;
}>;

export async function getProductQuestions({
  productId,
  criteria,
}: GetProductQuestionsConfig): Promise<PaginatedResult<Question>> {
  const { data } = await axios.get<PaginatedResult<Question>>(
    `/v1/products/${productId}/questions`,
    {
      params: criteria,
    }
  );

  return data;
}
