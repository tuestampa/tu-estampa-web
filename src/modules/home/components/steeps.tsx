import React from "react";
import step1 from "@/assets/1.svg";
import step2 from "@/assets/2.svg";
import step3 from "@/assets/3.svg";

interface StepProps {
  number: number | string;
  title: string;
  description: string;
  image: string;
}

const Step: React.FC<StepProps> = ({ number, title, description, image }) => {
  return (
    <div className="flex flex-col items-center text-center flex-1">
      <div className="flex justify-center items-center w-full">
        <img
          src={image}
          alt={`Step ${number}`}
          className="w-full max-w-[100px] sm:max-w-[150px] md:max-w-[200px] mb-4 mt-4"
        />
      </div>
      <div className="rounded-full bg-white border border-gray-500 w-12 h-12 flex items-center justify-center text-main font-bold mb-3 mt-4">
        {number}
      </div>
      <p className="font-bold text-lg mb-2">{title}</p>
      <p className="text-black text-sm">{description}</p>
    </div>
  );
};

const CombinedSteps: React.FC = () => {
  const steps = [
    {
      number: 1,
      title: "Elige un producto",
      description:
        "Encuentra en nuestra tienda el producto que quieras personalizar",
      image: step1,
    },
    {
      number: 2,
      title: "Sube tu Logo",
      description:
        "Utilizando nuestra herramienta integrada en la web, cargas tu logo y se aplica automáticamente a tu producto elegido",
      image: step2,
    },
    {
      number: 3,
      title: "Confirma tu pedido",
      description:
        "Revisa los detalles y confirma tu pedido para iniciar la personalización",
      image: step3,
    },
  ];

  return (
    <div className="flex flex-col md:flex-row md:space-x-6 justify-center items-stretch py-10">
      {steps.map((step, index) => (
        <Step
          key={index}
          number={step.number}
          title={step.title}
          description={step.description}
          image={step.image}
        />
      ))}
    </div>
  );
};

export default CombinedSteps;
