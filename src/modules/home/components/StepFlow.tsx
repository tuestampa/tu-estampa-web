import React from "react";

interface StepProps {
  number: number | string;
  title: string;
  description: string;
}

const Step: React.FC<StepProps> = ({ number, title, description }) => {
  return (
    <div className="flex flex-col items-center text-center px-4 py-6">
      <div className="rounded-full bg-white border border-gray-500 w-12 h-12 flex items-center justify-center text-main font-bold mb-3">
        {number}
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-black text-sm">{description}</p>
    </div>
  );
};

interface StepFlowProps {
  steps: StepProps[];
}

const StepFlow: React.FC<StepFlowProps> = ({ steps = [] }) => {
  return (
    <div className="flex flex-col md:flex-row md:space-x-6 justify-center items-center py-10">
      {Array.isArray(steps) &&
        steps.map((step, index) => (
          <Step
            key={index}
            number={step.number}
            title={step.title}
            description={step.description}
          />
        ))}
    </div>
  );
};

export default StepFlow;
