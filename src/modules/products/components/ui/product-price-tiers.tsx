import { ProductRangeDiscount } from "@/modules/listings/entities/product-range-discount";
import {
  calculateDiscountPercentage,
  calculateManufacturingDays,
  cn,
  formatMoney,
} from "@/modules/shared/lib";
import { PiGreaterThanOrEqualBold } from "react-icons/pi";
import { z } from "zod";

interface ProductPriceTierCardProps {
  minQuantity: number;
  price: number;
  manufacturingDays: number;
  isActive?: boolean;
  className?: string;
}

const ProductPriceTierCard = ({
  minQuantity,
  price,
  manufacturingDays,
  isActive = false,
  className,
}: ProductPriceTierCardProps) => {
  return (
    <div
      className={cn(
        "border border-gray-100 rounded-md shadow-md overflow-hidden",
        {
          "ring-1 ring-primary border-primary": isActive,
        },
        className,
      )}
    >
      <div
        className={cn(
          "h-14 flex items-center justify-center md:text-xl bg-gray-100",
          { "bg-primary text-white": isActive },
        )}
      >
        <PiGreaterThanOrEqualBold />
        {minQuantity} unidades
      </div>
      <div className="h-28 flex flex-col gap-2 items-center justify-center text-primary">
        <div className="flex items-baseline gap-2">
          <span className="text-xl">{formatMoney(price)}</span>
          <span className="md:text-lg">c/u</span>
        </div>
        <span className="text-black text-sm">
          {manufacturingDays} días de fabricación
        </span>
      </div>
    </div>
  );
};

interface DiscountSummaryProps {
  basePrice: number;
  discountedPrice: number;
}

const DiscountSummary = ({
  basePrice,
  discountedPrice,
}: DiscountSummaryProps) => (
  <div>
    <p className="text-sm line-through">{formatMoney(basePrice)}</p>
    <p className="flex items-center text-4xl space-x-2">
      <span>{formatMoney(discountedPrice)}</span>
      <span className="text-base text-success font-semibold">
        {calculateDiscountPercentage(basePrice, discountedPrice).toFixed(2)}%
        OFF
      </span>
    </p>
  </div>
);

const BasePrice = ({ price }: { price: number }) => (
  <div>
    <p className="flex items-center text-4xl space-x-2">{formatMoney(price)}</p>
  </div>
);

interface ProductPriceTiersProps {
  discounts: z.infer<typeof ProductRangeDiscount>[];
  printingTechnique: {
    baseTime: number;
    occupation: number;
    dayFactor: number;
  };
  quantity: number;
  basePrice: number;
  className?: string;
}

const ProductPriceTiers = ({
  discounts,
  printingTechnique,
  quantity,
  basePrice,
  className,
}: ProductPriceTiersProps) => {
  // If no discounts, show only the base price
  if (discounts.length === 0) {
    return (
      <div className={cn("space-y-3", className)}>
        <BasePrice price={basePrice} />
      </div>
    );
  }

  // Calculate prices and manufacturing days for each tier
  const tiers = discounts
    .map((discount) => {
      const discountedPrice =
        basePrice * (1 - discount.discountPercentage / 100);
      const manufacturingDays = calculateManufacturingDays(
        printingTechnique,
        discount.minQuantity,
      );

      return {
        minQuantity: discount.minQuantity,
        price: discountedPrice,
        manufacturingDays,
        discountPercentage: discount.discountPercentage,
      };
    })
    .sort((a, b) => a.minQuantity - b.minQuantity);

  // Find the active tier based on quantity (highest minQuantity that is <= quantity)
  const activeTier = tiers.find((tier) => quantity >= tier.minQuantity);

  return (
    <div className={cn("space-y-3", className)}>
      <div
        className={cn("sm:grid gap-3 mb-4", {
          "grid-cols-1": tiers.length === 1,
          "grid-cols-2": tiers.length === 2,
          "grid-cols-3": tiers.length >= 3,
        })}
      >
        {tiers.map((tier) => (
          <ProductPriceTierCard
            key={tier.minQuantity}
            minQuantity={tier.minQuantity}
            price={tier.price}
            manufacturingDays={tier.manufacturingDays}
            isActive={activeTier?.minQuantity === tier.minQuantity}
          />
        ))}
      </div>

      {activeTier ? (
        <DiscountSummary
          basePrice={basePrice}
          discountedPrice={activeTier.price}
        />
      ) : (
        <BasePrice price={basePrice} />
      )}
    </div>
  );
};

export default ProductPriceTiers;
