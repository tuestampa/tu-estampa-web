interface CardHelpProps {
  title: string;
  description: string;
  sections: number;
  icon: string;
}
const CardHelp: React.FC<CardHelpProps> = ({
  title,
  description,
  sections,
  icon,
}) => {
  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-4 flex flex-col sm:flex-row items-center sm:items-start cursor-pointer">
      <img
        src={icon}
        alt="Icono de Logística"
        className="w-20 h-20 mb-4 sm:mb-0 sm:mr-4"
      />
      <div className="text-center sm:text-left">
        <h2 className="text-lg font-semibold text-blue-800">{title}</h2>
        <p className="text-sm text-gray-600 mt-2">{description}</p>
        <div className="mt-4 text-sm text-gray-600">
          <p>{sections} Secciones</p>
        </div>
      </div>
    </div>
  );
};

export default CardHelp;
