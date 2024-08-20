import React from "react";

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
      className="bg-white sm:p-6 rounded-lg shadow-lg flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-4 cursor-pointer border-2 border-gray-200"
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
    </div>
  );
};

export default CardHelp;
