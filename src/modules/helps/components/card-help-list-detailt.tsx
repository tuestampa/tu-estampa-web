interface CardHelpListDetailtProps {
  name: string;
  content: string;
}

const CardHelpListDetailt: React.FC<CardHelpListDetailtProps> = ({
  name,
  content,
}) => {
  return (
    <div className="bg-gray-100 p-2 rounded-lg shadow-lg border-2 border-gray-200">
      <div>
        <h1 className="text-center text-gray-500 text-2xl font-bold mb-8">
          {name}
        </h1>
        <h2 className="text-center text-gray-500 text-base">{content}</h2>
      </div>
    </div>
  );
};

export default CardHelpListDetailt;
