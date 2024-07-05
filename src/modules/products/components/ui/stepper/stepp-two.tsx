import React from "react";
import OrderForm from "../order-form";
import CardOrder from "../card-order";

const StepTwo: React.FC = () => {
  return (
    <div className="grid grid-cols-2">
      <OrderForm />
      <CardOrder />
    </div>
  );
};

export default StepTwo;
