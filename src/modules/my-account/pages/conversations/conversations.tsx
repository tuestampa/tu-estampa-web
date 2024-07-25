import { productsquestions } from "@/modules/home/data/products";
import ProductQuestion from "../../components/ui/product-question";
import SectionTitle from "../../components/ui/section-title";
import { useProductQuestionsQuery } from "@/modules/products/queries/question-queries";
import { useState } from "react";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";

const Conversations = () => {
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
          value: "f1318220-15a4-4890-9a15-3c3531340a25",
        },
      ],
    },
  });

  return (
    <div>
      <SectionTitle>Preguntas y Respuestas</SectionTitle>

      <QueryMatcher queryResult={questionsQueryResult}>
        {({ results: questions }) => (
          <div className="space-y-4">
            {questions.map((question) => (
              <ProductQuestion key={question.id} question={question} />
            ))}
          </div>
        )}
      </QueryMatcher>
    </div>
  );
};

export default Conversations;
