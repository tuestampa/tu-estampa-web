interface FrequentQuestionsProps {
  content: string;
}

const FrequentQuestions: React.FC<FrequentQuestionsProps> = ({ content }) => {
  return (
    <div className="space-y-4">
      <div className="text-center mt-4 mb-4 p-4 text-2xl font-bold">
        <h2>Preguntas frecuentes de nuestros clientes</h2>
      </div>

      <div className="border border-gray-300 p-4">{content}</div>
    </div>
  );
};

export default FrequentQuestions;
