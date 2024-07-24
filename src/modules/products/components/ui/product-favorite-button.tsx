import { useMutation } from "@tanstack/react-query";
import {
  addProductToFavorite,
  deleteProductFromFavorite,
} from "../../api/products-api";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { useCallback } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { ReloadIcon } from "@radix-ui/react-icons";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { cn } from "@/modules/shared/lib";

interface ProductFavoriteButtonProps {
  className?: string;
  onClick?: () => void;
  isFavorite: boolean;
  productId: string;
}

const ProductFavoriteButton = ({
  className,
  onClick,
  isFavorite,
  productId,
}: ProductFavoriteButtonProps) => {
  const { toast } = useToast();

  const addToFavoriteMutation = useMutation({
    mutationFn: addProductToFavorite,
    onError: () => {
      // TODO: HANDLE ERROR
    },
    onSuccess: () => {
      toast({
        title: "Producto agregado a favoritos",
      });
      // TODO: update query
    },
  });

  const removeFromFavoriteMutation = useMutation({
    mutationFn: deleteProductFromFavorite,
    onError: () => {
      // TODO: HANDLE ERROR
    },
    onSuccess: () => {
      toast({
        title: "Producto eliminado de favoritos",
      });
      // TODO: update query
    },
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
    addToFavoriteMutation.mutate,
    removeFromFavoriteMutation.mutate,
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
              <FaHeart className="text-2xl text-primary" />
            ) : (
              <FaRegHeart className="text-2xl text-primary" />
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

export default ProductFavoriteButton;
