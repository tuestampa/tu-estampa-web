import { FaChevronRight } from "react-icons/fa";

interface CardHelpListProps {
  name: string;
  onClick?: () => void;
}

const CardHelpList: React.FC<CardHelpListProps> = ({ name, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white p-2 sm:p-4 rounded-lg shadow-lg cursor-pointer border-2 border-gray-200 hover:border-primary transition-colors duration-300 flex justify-between items-center"
    >
      <h2 className="text-sm sm:text-lg font-semibold text-gray-400">{name}</h2>
      <FaChevronRight className="text-gray-400" />
    </div>
  );
};

export default CardHelpList;
