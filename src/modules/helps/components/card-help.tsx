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
      className="bg-white p-2 sm:p-4 rounded-lg shadow-lg cursor-pointer border-2 border-gray-200 hover:border-primary transition-colors duration-300 flex justify-between items-center"
    >
      <img
        src={icon}
        alt={name}
        className="w-18 h-18 sm:w-14 sm:h-14 object-cover"
      />
      <div className="text-center sm:text-left">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <p className="text-gray-600 text-sm mt-1">{description}</p>
      </div>
      <FaChevronRight className="text-gray-400" />
    </div>
  );
};

export default CardHelp;
