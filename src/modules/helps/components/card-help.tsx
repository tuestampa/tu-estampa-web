import React from "react";
import { FaChevronRight } from "react-icons/fa";

interface CardHelpProps {
  name: string;
  description: string;
  icon: string;
  onClick?: () => void;
}

const CardHelp: React.FC<CardHelpProps> = ({
  name,
  description,
  icon,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white p-3 sm:p-4 rounded-lg shadow-lg cursor-pointer border-2 border-gray-200 hover:border-primary transition-colors duration-300 flex items-center space-x-3 sm:space-x-4"
    >
      <img
        src={icon}
        alt={name}
        className="w-12 h-12 sm:w-14 sm:h-14 object-contain flex-shrink-0"
      />
      <div className="flex-grow">
        <p className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-1">
          {name}
        </p>
        <p className="text-gray-600 text-xs sm:text-sm mt-1 line-clamp-2">
          {description}
        </p>
      </div>
      <FaChevronRight className="text-gray-400 flex-shrink-0" />
    </div>
  );
};

export default CardHelp;
