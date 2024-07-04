import React, { useState } from "react";
import { Button } from "@/modules/shared/components/ui/button";
import { Link } from "react-router-dom";
import StepOne from "./stepp-one";
import StepTwo from "./stepp-two";

const steps: React.FC[] = [StepOne, StepTwo];

const Stepper: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const CurrentStepComponent = steps[currentStep];
  const handlePrevious = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  };
  const handleStepClick = (index: number) => {
    setCurrentStep(index);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        {steps.map((_, index) => (
          <div
            key={index}
            className={`h-10 w-10 flex items-center justify-center rounded-full cursor-pointer ${
              index === currentStep ? "bg-primary text-white" : "border"
            }`}
            onClick={() => handleStepClick(index)}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <div className="mb-4">
        {CurrentStepComponent && <CurrentStepComponent />}
      </div>
      <div className="flex justify-between">
        <Button
          className=" bg-black"
          onClick={handlePrevious}
          disabled={currentStep === 0}
        >
          Anterior
        </Button>
        {currentStep === steps.length - 1 ? (
          <Link to="/finalizar-compra">
            <Button className="bg-black">Finalizar compra</Button>
          </Link>
        ) : (
          <Button
            className="bg-black"
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={currentStep === steps.length - 1}
          >
            Siguiente
          </Button>
        )}
      </div>
    </div>
  );
};

export default Stepper;
