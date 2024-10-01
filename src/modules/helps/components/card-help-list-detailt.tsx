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
      <div>
        <div>
          <p className="text-center text-black text-base font-semibold">
            {name}
          </p>
        </div>
        <div>
          <p className="text-center text-gray-500 text-base">{content}</p>
        </div>
      </div>
      <FaChevronRight className="text-gray-400" />
    </div>
  );
};

export default CardHelpListDetailt;
