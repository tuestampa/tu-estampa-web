import SectionTitle from "@/modules/my-account/components/ui/section-title";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { getProductQuestionsQuery } from "../../queries/question-queries";
import { formatDate } from "@/modules/shared/lib";
import { useState } from "react";
import Pagination from "@/modules/shared/components/data-display/pagination";
import ProductQuestionForm from "./product-question-form";

const ProductDetailsQuestions = ({ productId }: { productId: string }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const [productQuestionsQueryKey, productQuestionsQueryResult] =
    getProductQuestionsQuery({
      criteria: {
        size: 10,
        page: currentPage,
        sorts: [{ field: "createdAt", direction: "desc" }],
        filters: [{ field: "productId", operator: "=", value: productId }],
      },
    });

  return (
    <div className="container mt-20">
      <SectionTitle className="flex items-center">
        <FaRegCircleQuestion className="mr-2" /> Preguntas y respuestas
      </SectionTitle>

      <ProductQuestionForm
        productId={productId}
        queryKey={productQuestionsQueryKey}
      />

      <QueryMatcher queryResult={productQuestionsQueryResult}>
        {({ results: questions, totalPages }) => (
          <div className="space-y-4">
            {questions.map((question) => (
              <div
                key={question.id}
                className="space-y-1 border-b pb-4 text-sm last-of-type:border-b-0"
              >
                <p>{question.content}</p>
                {question.answer && (
                  <p className="pl-4 text-gray-500">
                    - {question.answer.content}{" "}
                    <i className="italic">
                      {formatDate(question.answer.createdAt)}
                    </i>
                  </p>
                )}
              </div>
            ))}
            {!!totalPages && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        )}
      </QueryMatcher>
    </div>
  );
};

export default ProductDetailsQuestions;
