import { Question } from "@/modules/products/dtos/question-dtos";
import { formatDate } from "@/modules/shared/lib";
import { Link } from "react-router-dom";

interface ProductQuestionProps {
  question: Question;
}

const ProductQuestion: React.FC<ProductQuestionProps> = ({ question }) => {
  return (
    <div className="p-4 flex flex-col md:flex-row justify-between space-y-3 md:space-y-0 md:space-x-3 shadow-md rounded-md border border-gray-100 bg-white">
      <div className="space-y-3 flex-1">
        <p className="text-gray-600">
          {question.content} -{" "}
          <span className="text-xs text-gray-400">
            {formatDate(question.createdAt)}
          </span>
        </p>

        {question.answer && (
          <p className="text-gray-600">
            {question.answer.content} -{" "}
            <span className="text-xs text-gray-400">
              {formatDate(question.answer.createdAt)}
            </span>
          </p>
        )}
      </div>

      <Link
        className="md:w-52 w-full flex md:flex-col items-center border-t md:border-t-0 md:border-l pt-3 md:pt-0"
        to={`/producto/${question.product.id}`}
      >
        <img
          src={question.product.image}
          alt={question.product.name}
          className="w-20 h-20 object-contain object-center"
        />

        <span
          className="w-full text-primary text-sm text-center truncate mt-2 md:mt-0"
          title={question.product.name}
        >
          {question.product.name}
        </span>
      </Link>
    </div>
  );
};

export default ProductQuestion;
