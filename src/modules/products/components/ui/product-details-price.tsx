import { match, P } from "ts-pattern";
import { ProductDetail } from "../../dtos/product-dtos";
import { calculateDiscountPercentage, cn } from "@/modules/shared/lib";
import ProductQuantityDiscountPrice from "./product-quantity-discount-price";

const SimplePrice = ({ price }: { price: number }) => (
  <p className="text-4xl">$ {price.toFixed(2)}</p>
);

const DiscountPrice = ({
  discountPrice,
  price,
}: {
  price: number;
  discountPrice: number;
}) => (
  <div>
    <p className="text-sm line-through">$ {price.toFixed(2)}</p>
    <p className="flex items-center text-4xl space-x-2">
      <span>$ {discountPrice.toFixed(2)}</span>
      <span className="text-base text-success font-semibold">
        {calculateDiscountPercentage(price, discountPrice)}% OFF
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
  return match(product.discount)
    .with(null, () => <SimplePrice price={product.price} />)
    .with({ type: "fixed", price: P.select() }, (discountPrice) => (
      <DiscountPrice discountPrice={discountPrice} price={product.price} />
    ))
    .with({ type: "quantity", thresholds: P.select() }, (thresholds) => {
      const matchedTreshold = [...thresholds]
        .sort((a, b) => b.quantity - a.quantity)
        .find((t) => quantity >= t.quantity);

      return (
        <div className="space-y-3">
          {/* {matchedTreshold ? (
            <DiscountPrice
              discountPrice={matchedTreshold.price}
              price={product.price}
            />
          ) : (
            <SimplePrice price={product.price} />
          )} */}

          <div
            className={cn("grid grid-cols-3 gap-3", {
              "grid-cols-1": thresholds.length === 1,
              "grid-cols-2": thresholds.length === 2,
            })}
          >
            {thresholds.map((threshold) => (
              <ProductQuantityDiscountPrice
                key={threshold.quantity}
                threshold={threshold}
                isActive={threshold === matchedTreshold}
              />
            ))}
          </div>

          {matchedTreshold ? (
            <DiscountPrice
              discountPrice={matchedTreshold.price}
              price={product.price}
            />
          ) : (
            <SimplePrice price={product.price} />
          )}
        </div>
      );
    })
    .exhaustive();
};

export default ProductDetailsPrice;
