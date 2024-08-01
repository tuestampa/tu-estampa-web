import { useMutation, useQueryClient } from "@tanstack/react-query";
import { produce } from "immer";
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
import { UseProductsQuery } from "../../queries/product-queries";

interface ProductFavoriteButtonProps {
  className?: string;
  onClick?: () => void;
  isFavorite: boolean;
  productId: string;
  productsQueryKey?: UseProductsQuery.Key;
  horizontal?: boolean;
}

const ProductFavoriteButton = ({
  className,
  onClick,
  isFavorite,
  productId,
  productsQueryKey,
  horizontal = false,
}: ProductFavoriteButtonProps) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const addToFavoriteMutation = useMutation({
    mutationFn: addProductToFavorite,
    onMutate: async (productId) => {
      if (!productsQueryKey) {
        return;
      }

      await queryClient.cancelQueries({ queryKey: productsQueryKey });

      const previousProducts =
        queryClient.getQueryData<UseProductsQuery.Data>(productsQueryKey);

      queryClient.setQueryData(
        productsQueryKey,
        (old: NonNullable<UseProductsQuery.Data>) =>
          produce(old, (draft) => {
            const index = draft.results.findIndex(
              (product) => product.id === productId
            );

            if (index < 0) {
              return;
            }

            draft.results[index].isFavorite = true;
          })
      );

      return { previousProducts };
    },
    onError: (_, __, context) => {
      if (!productsQueryKey || !context) {
        return;
      }

      queryClient.setQueryData(productsQueryKey, context.previousProducts);
    },
    onSuccess: () => {
      toast({
        title: "Producto agregado a favoritos",
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: productsQueryKey,
      });
    },
  });

  const removeFromFavoriteMutation = useMutation({
    mutationFn: deleteProductFromFavorite,
    onMutate: async (productId) => {
      if (!productsQueryKey) {
        return;
      }

      await queryClient.cancelQueries({ queryKey: productsQueryKey });

      const previousProducts =
        queryClient.getQueryData<UseProductsQuery.Data>(productsQueryKey);

      queryClient.setQueryData(
        productsQueryKey,
        (old: NonNullable<UseProductsQuery.Data>) =>
          produce(old, (draft) => {
            const index = draft.results.findIndex(
              (product) => product.id === productId
            );

            if (index < 0) {
              return;
            }

            draft.results[index].isFavorite = false;
          })
      );

      return { previousProducts };
    },
    onError: (_, __, context) => {
      if (!productsQueryKey || !context) {
        return;
      }

      queryClient.setQueryData(productsQueryKey, context.previousProducts);
    },
    onSuccess: () => {
      toast({
        title: "Producto eliminado de favoritos",
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: productsQueryKey,
      });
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
            className={cn(horizontal && "absolute top-3 right-3", className)}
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
