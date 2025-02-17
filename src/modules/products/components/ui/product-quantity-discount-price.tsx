import { cn, formatMoney } from "@/modules/shared/lib";
import { ProductDetail } from "../../dtos/product-dtos";
import { PiGreaterThanOrEqualBold } from "react-icons/pi";

interface ProductQuantityDiscountPriceProps {
  className?: string;
  price: ProductDetail["prices"][number];
  isActive?: boolean;
}

const ProductQuantityDiscountPrice = ({
  className,
  price,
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
          "h-14 flex items-center justify-center md:text-xl bg-gray-100",
          { "bg-primary text-white": isActive }
        )}
      >
        <PiGreaterThanOrEqualBold />
        {price.quantity} u.
      </div>
      <div className="h-28 flex flex-col gap-2 items-center justify-center text-primary">
        <div className="flex items-baseline gap-2">
          <span className="text-xl md:text-4xl">
            {formatMoney(price.price)}
          </span>
          <span className="md:text-2xl">c/u</span>
        </div>
        <span className="text-black text-sm">
          {price.manufacturingDays} días de fabricación
        </span>
      </div>
    </div>
  );
};

export default ProductQuantityDiscountPrice;
