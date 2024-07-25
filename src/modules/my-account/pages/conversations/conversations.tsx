import ProductQuestion from "../../components/ui/product-question";
import SectionTitle from "../../components/ui/section-title";
import { useProductQuestionsQuery } from "@/modules/products/queries/question-queries";
import { useState } from "react";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Pagination from "@/modules/shared/components/data-display/pagination";
import { useAuth } from "@/modules/auth/context/auth-context";

const Conversations = () => {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);

  const [questionsQueryResult] = useProductQuestionsQuery({
    criteria: {
      size: 10,
      page: currentPage,
      sorts: [{ field: "createdAt", direction: "desc" }],
      filters: [
        {
          field: "customerId",
          operator: "=",
          value: user!.id,
        },
      ],
    },
  });

  return (
    <div>
      <SectionTitle>Preguntas y Respuestas</SectionTitle>

      <QueryMatcher queryResult={questionsQueryResult}>
        {({ results: questions, totalPages }) => (
          <div className="space-y-4">
            {questions.map((question) => (
              <ProductQuestion key={question.id} question={question} />
            ))}

            {!!totalPages && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        )}
      </QueryMatcher>
    </div>
  );
};

export default Conversations;
