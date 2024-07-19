import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { cn } from "@/modules/shared/lib";
import { useCallback } from "react";
import { ListingProductDto } from "../../dtos/product-dtos";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { useMutation } from "@tanstack/react-query";
import {
  addProductToFavorite,
  deleteProductFromFavorite,
} from "../../api/products-api";
import { toast } from "@/modules/shared/components/ui/use-toast";
import { ReloadIcon } from "@radix-ui/react-icons";

interface FavoriteButtonProps {
  className?: string;
  onClick?: () => void;
  isFavorite: boolean;
  productId: string;
}

const FavoriteButton = (props: FavoriteButtonProps) => {
  const { className, onClick, isFavorite, productId } = props;

  const addToFavoriteMutation = useMutation({
    mutationFn: addProductToFavorite,
    onError: () => {
      toast({
        title: "Producto agregado a favoritos",
      });
    },
    onSuccess: () => {},
  });

  const removeFromFavoriteMutation = useMutation({
    mutationFn: deleteProductFromFavorite,
    onError: () => {
      toast({
        title: "Producto eliminado de favoritos",
      });
    },
    onSuccess: () => {},
  });

  const handleToggleFavorite = useCallback(async () => {
    if (isFavorite) {
      removeFromFavoriteMutation.mutate(productId);
    } else {
      addToFavoriteMutation.mutate(productId);
    }
  }, [
    productId,
    isFavorite,
    addToFavoriteMutation,
    removeFromFavoriteMutation,
  ]);

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            className={className}
            onClick={(e: React.SyntheticEvent) => {
              e.preventDefault();
              onClick?.();
              handleToggleFavorite();
            }}
            disabled={
              addToFavoriteMutation.isPending ||
              removeFromFavoriteMutation.isPending
            }
          >
            {addToFavoriteMutation.isPending ||
            removeFromFavoriteMutation.isPending ? (
              <ReloadIcon className="h-4 w-4 animate-spin" />
            ) : isFavorite ? (
              <FaHeart className="text-xl text-primary" />
            ) : (
              <FaRegHeart className="text-xl text-primary" />
            )}
          </button>
        </TooltipTrigger>
        <TooltipContent
          sideOffset={15}
          className={cn({
            "data-[state=delayed-open]:bg-destructive": isFavorite,
            "data-[state=delayed-open]:bg-success": !isFavorite,
          })}
        >
          {isFavorite ? <p>Quitar de favoritos</p> : <p>Agregar a favoritos</p>}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

interface ProductCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  product: ListingProductDto;
  horizontal?: boolean;
}

const ProductCard = ({ horizontal = false, product }: ProductCardProps) => {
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
        <FavoriteButton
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
              ${product.price}
            </span>
          </span>
          {product.discountPrice && (
            <span className="text-xl font-semibold text-primary">
              Ahora ${product.discountPrice}
            </span>
          )}
        </div>
      </div>

      {horizontal && (
        <div className="flex items-center justify-center">
          <FavoriteButton
            isFavorite={product.isFavorite}
            productId={product.id}
          />
        </div>
      )}
    </Link>
  );
};

export default ProductCard;
