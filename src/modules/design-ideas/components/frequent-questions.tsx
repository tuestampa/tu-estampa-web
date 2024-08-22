import React from "react";

interface FrequentQuestionsProps {
  name: string;
}

const FrequentQuestions: React.FC<FrequentQuestionsProps> = ({ name }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mx-2 my-2 w-full sm:w-48 md:w-56 lg:w-64 h-auto flex items-center justify-center">
      <p className="text-center text-sm sm:text-base md:text-lg break-words">
        {name}
      </p>
    </div>
  );
};

export default FrequentQuestions;
