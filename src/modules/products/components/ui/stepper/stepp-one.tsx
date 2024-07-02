import OrderSummary from "../order-summary";
import SliderProduct from "../slider-product";

const StepOne: React.FC = () => {
  return (
    <div className=" grid grid-cols-2">
      <OrderSummary />
      <SliderProduct />
    </div>
  );
};

export default StepOne;
