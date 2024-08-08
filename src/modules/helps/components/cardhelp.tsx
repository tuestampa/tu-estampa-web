import React from "react";

interface CardHelpProps {
  name: string;
  description: string;
  icon: string;
}

const CardHelp: React.FC<CardHelpProps> = ({ name, description, icon }) => {
  return (
    <div className="card">
      <img src={icon} alt={name} className="card-icon" />
      <h2>{name}</h2>
      <p>{description}</p>
    </div>
  );
};

export default CardHelp;
