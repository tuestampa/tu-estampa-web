import { FaChevronRight } from "react-icons/fa";

interface CardHelpListDetailtProps {
  name: string;
  content: string;
}

const CardHelpListDetailt: React.FC<CardHelpListDetailtProps> = ({
  name,
  content,
}) => {
  return (
    <div className="bg-white p-2 sm:p-4 rounded-lg shadow-lg cursor-pointer border-2 border-gray-200 hover:border-primary transition-colors duration-300 flex justify-between items-center">
      <h1 className="sm:text-lg font-bold text-4xl text-black">{name}</h1>
      <h2 className="text-sm sm:text-lg font-semibold text-gray-400">
        {content}
      </h2>
      <FaChevronRight className="text-gray-400" />
    </div>
  );
};

export default CardHelpListDetailt;
