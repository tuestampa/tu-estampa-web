import { cn } from "@/modules/shared/lib";
import { QuantityDiscount } from "../../dtos/product-dtos";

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
      className={cn("border rounded-md shadow-md overflow-hidden", className)}
    >
      <div
        className={cn(
          "h-14 flex items-center justify-center text-xl font-semibold bg-gray-200",
          { "bg-primary text-white": isActive }
        )}
      >
        {">="}
        {threshold.quantity}
      </div>
      <div className="h-28 flex flex-col items-center justify-center text-primary">
        <span className="text-4xl">$ {threshold.price.toFixed(2)}</span>
        <span className="text-2xl">c/u</span>
      </div>
    </div>
  );
};

export default ProductQuantityDiscountPrice;
