import SectionTitle from "@/modules/my-account/components/ui/section-title";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { Button } from "@/modules/shared/components/ui/button";
import { Label } from "@/modules/shared/components/ui/label";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { getProductQuestionsQuery } from "../../queries/question-queries";
import { formatDate } from "@/modules/shared/lib";
import { useState } from "react";
import Pagination from "@/modules/shared/components/data-display/pagination";

const ProductDetailsQuestions = ({ productId }: { productId: string }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const productQuestionsQueryResult = getProductQuestionsQuery({
    productId,
    criteria: {
      size: 10,
      page: currentPage,
    },
  });

  return (
    <div className="container mt-20">
      <SectionTitle className="flex items-center">
        <FaRegCircleQuestion className="mr-2" /> Preguntas y respuestas
      </SectionTitle>

      <form className="space-y-2">
        <div className="space-y-2">
          <Label>Hacé una pregunta</Label>
          <Textarea placeholder="Escribí tu pregunta..." />
        </div>
        <div className="flex justify-end">
          <Button>Enviar</Button>
        </div>
      </form>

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
