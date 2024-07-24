import { cn } from "@/modules/shared/lib";
import { QuantityDiscount } from "../../dtos/product-dtos";
import { PiGreaterThanOrEqualBold } from "react-icons/pi";

interface ProductQuantityDiscountPriceProps {
  className?: string;
  threshold: QuantityDiscount["thresholds"][number];
  isActive?: boolean;
}

const ProductQuantityDiscountPrice = ({
  className,
  threshold,
  isActive = false,
}: ProductQuantityDiscountPriceProps) => {
  return (
    <div
      className={cn(
        "border border-gray-100 rounded-md shadow-md overflow-hidden",
        {
          "ring-1 ring-primary border-primary": isActive,
        },
        className
      )}
    >
      <div
        className={cn(
          "h-14 flex items-center justify-center text-xl font-semibold bg-gray-100",
          { "bg-primary text-white": isActive }
        )}
      >
        <PiGreaterThanOrEqualBold />
        {threshold.quantity} u.
      </div>
      <div className="h-28 flex flex-col items-center justify-center text-primary">
        <span className="text-4xl">$ {threshold.price.toFixed(2)}</span>
        <span className="text-2xl">c/u</span>
      </div>
    </div>
  );
};

export default ProductQuantityDiscountPrice;
