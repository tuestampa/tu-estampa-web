import { ProductDetail } from "../../dtos/product-dtos";
import {
  calculateDiscountPercentage,
  cn,
  formatMoney,
  sortPriceListByPriceFromHighestToLowest,
  sortPriceListByPriceFromLowestToHighest,
} from "@/modules/shared/lib";
import ProductQuantityDiscountPrice from "./product-quantity-discount-price";

const SimplePrice = ({ price }: { price: number }) => (
  <p className="text-4xl">{formatMoney(price)}</p>
);

const DiscountPrice = ({
  discountPrice,
  price,
}: {
  price: number;
  discountPrice: number;
}) => (
  <div>
    <p className="text-sm line-through">{formatMoney(price)}</p>
    <p className="flex items-center text-4xl space-x-2">
      <span>{formatMoney(discountPrice)}</span>
      <span className="text-base text-success font-semibold">
        {calculateDiscountPercentage(price, discountPrice).toFixed(2)}% OFF
      </span>
    </p>
  </div>
);

interface ProductDetailsPriceProps {
  product: ProductDetail;
  quantity: number;
}

const ProductDetailsPrice = ({
  product,
  quantity,
}: ProductDetailsPriceProps) => {
  const pricesFromLowestToHighest = sortPriceListByPriceFromLowestToHighest(
    product.prices
  );
  const pricesFromHighestToLowest = sortPriceListByPriceFromHighestToLowest(
    product.prices
  );

  const highestPrice = pricesFromHighestToLowest[0];
  const matchedPrice = pricesFromLowestToHighest.find(
    (t) => quantity >= t.quantity
  );

  return (
    <div className="space-y-3">
      <div
        className={cn("grid grid-cols-3 gap-3 mb-4", {
          "grid-cols-1": pricesFromLowestToHighest.length === 1,
          "grid-cols-2": pricesFromLowestToHighest.length === 2,
        })}
      >
        {pricesFromHighestToLowest.map((price) => (
          <ProductQuantityDiscountPrice
            key={price.quantity}
            price={price}
            isActive={price === matchedPrice}
          />
        ))}
      </div>

      {!matchedPrice || highestPrice === matchedPrice ? (
        <SimplePrice price={highestPrice.price} />
      ) : (
        <DiscountPrice
          discountPrice={matchedPrice.price}
          price={highestPrice.price}
        />
      )}
    </div>
  );
};

export default ProductDetailsPrice;
