import { Link } from "react-router-dom";
import { cn, formatMoney } from "@/modules/shared/lib";
import { ListingProductDto } from "../../dtos/product-dtos";
import ProductFavoriteButton from "./product-favorite-button";
import { UseProductsQuery } from "../../queries/product-queries";

interface ProductCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  product: ListingProductDto;
  horizontal?: boolean;
  productsQueryKey?: UseProductsQuery[1];
}

const ProductCard = ({
  horizontal = false,
  product,
  productsQueryKey,
}: ProductCardProps) => {
  return (
    <Link
      to={`/producto/${product.id}`}
      className={cn(
        "relative rounded-md p-3 shadow-md border border-gray-100 space-y-3 bg-white",
        {
          "grid grid-cols-[180px_1fr_40px]": horizontal,
        }
      )}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full aspect-square object-contain object-center rounded-md"
      />

      {!horizontal && (
        <ProductFavoriteButton
          productsQueryKey={productsQueryKey}
          isFavorite={product.isFavorite}
          className="absolute top-3 right-3"
          productId={product.id}
        />
      )}

      <div className="space-y-2">
        <p className="text-md capitalize">{product.name}</p>

        <div className="flex items-center justify-between space-x-3">
          <span
            className={cn("text-xl font-semibold", {
              "text-xs": !!product.discountPrice,
            })}
          >
            {product.discountPrice && <span className="mr-1">Antes</span>}
            <span className={cn(product.discountPrice && "line-through")}>
              {formatMoney(product.price)}
            </span>
          </span>
          {product.discountPrice && (
            <span className="text-xl font-semibold text-primary">
              Ahora {formatMoney(product.discountPrice)}
            </span>
          )}
        </div>
      </div>

      {horizontal && (
        <div className="flex items-center justify-center">
          <ProductFavoriteButton
            productsQueryKey={productsQueryKey}
            isFavorite={product.isFavorite}
            productId={product.id}
          />
        </div>
      )}
    </Link>
  );
};

export default ProductCard;
