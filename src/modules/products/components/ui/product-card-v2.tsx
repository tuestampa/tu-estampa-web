import { Link } from "react-router-dom";
import { cn, formatMoney } from "@/modules/shared/lib";
import ProductFavoriteButton from "./product-favorite-button";

const ProductImage = ({ image, alt }: { image: string; alt: string }) => (
  <img
    src={image}
    alt={alt}
    className="w-full aspect-square object-contain object-center rounded-md"
    loading="lazy"
  />
);

const ProductContent = (props: React.ComponentProps<"div">) => (
  <div className="space-y-2" {...props} />
);

const ProductName = ({ ...props }: React.ComponentProps<"p">) => (
  <p className="text-md capitalize" {...props} />
);

const ProductPrice = ({
  price,
  discountPrice,
  ...props
}: React.ComponentProps<"div"> & { price: number; discountPrice?: number }) => (
  <div
    className="flex flex-col sm:flex-row sm:items-center sm:justify-between sm:space-x-3"
    {...props}
  >
    <span
      className={cn("text-xl font-semibold", {
        "text-xs": !!discountPrice,
      })}
    >
      {discountPrice && <span className="mr-1">Antes</span>}
      <span className={cn(discountPrice && "line-through")}>
        {formatMoney(price)}
      </span>
    </span>
    {discountPrice && (
      <span className="font-semibold text-primary">
        Ahora {formatMoney(discountPrice)}
      </span>
    )}
  </div>
);

const ProductFavoriteButtonHContainer = (
  props: React.ComponentProps<"div">
) => <div className="flex items-center justify-center" {...props} />;

interface ProductCardRootProps
  extends React.PropsWithChildren<React.ComponentProps<typeof Link>> {
  horizontal?: boolean;
}

const ProductCardRoot = ({
  children,
  horizontal = false,
  className,
  ...props
}: ProductCardRootProps) => {
  return (
    <Link
      className={cn(
        "relative block h-full rounded-md p-3 shadow-md border border-gray-100 bg-white",
        {
          "space-y-3": !horizontal,
          "grid grid-cols-[180px_1fr_40px]": horizontal,
        },
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
};

const ProductCard = Object.assign(ProductCardRoot, {
  Image: ProductImage,
  FavoriteButton: ProductFavoriteButton,
  FavoriteButtonHContainer: ProductFavoriteButtonHContainer,
  Content: ProductContent,
  Name: ProductName,
  Price: ProductPrice,
});

export default ProductCard;
