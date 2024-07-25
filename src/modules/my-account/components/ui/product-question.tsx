interface ProductQuentionsProps {
  question: Question;
}

import { Question } from "@/modules/products/dtos/question-dtos";
import { formatDate } from "@/modules/shared/lib";
import { Link } from "react-router-dom";

const ProductQuestion: React.FC<ProductQuentionsProps> = ({ question }) => {
  return (
    <div className="p-4 flex justify-between space-x-3 shadow-md rounded-md border border-gray-100 bg-white">
      <div className="space-y-3">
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
        className="w-52 pl-3 flex flex-col items-center border-l"
        to={`/producto/${question.product.id}`}
      >
        <img
          src={question.product.image}
          alt={question.product.name}
          className="w-28 h-28 object-contain object-center"
        />

        <span
          className="w-full text-primary text-base text-center truncate"
          title={question.product.name}
        >
          {question.product.name}
        </span>
      </Link>
    </div>
  );
};

export default ProductQuestion;
