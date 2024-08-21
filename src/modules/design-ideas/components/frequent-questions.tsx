import React from "react";

interface FrequentQuestionsProps {
  name: string;
}

const FrequentQuestions: React.FC<FrequentQuestionsProps> = ({ name }) => {
  return (
    <div className="border border-gray-300 sm:p-3 rounded-md mx-2 sm:mx-3 md:mx-4 my-2 sm:my-3 md:my-4 w-full sm:w-auto">
      <p className="text-sm text-center sm:text-base md:text-lg break-words">
        {name}
      </p>
    </div>
  );
};

export default FrequentQuestions;
