export const CardData = [
  {
    title: "Logística de almacenamiento",
    description:
      "Encuentra respuestas a tus preguntas sobre términos y políticas relacionados con los productos y servicios de Tuestampa.",
    sections: 3,
    icon: "/src/assets/vector1.png",
  },
  {
    title: "Logística de almacenamiento",
    description:
      "Encuentra respuestas a tus preguntas sobre términos y políticas relacionados con los productos y servicios de Tuestampa.",
    sections: 3,
    icon: "/src/assets/vector1.png",
  },
];

const CardHelp = () => {
  return (
    <div className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-4 flex items-center">
      <img
        src="/src/assets/vector1.png"
        alt="Icono de Logística"
        className="w-20 h-20 mr-4"
      />
      <div>
        <h2 className="text-lg font-semibold text-blue-800">
          Logística de almacenamiento
        </h2>
        <p className="text-sm text-gray-600">
          Encuentra respuestas a tus preguntas sobre términos y políticas
          relacionados con los productos y servicios de Tuestampa.
        </p>
        <div className="mt-4">
          <p>3 Secciones</p>
        </div>
      </div>
    </div>
  );
};

export default CardHelp;
