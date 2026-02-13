import {
  createShoppingCartV2,
  getActiveShoppingCartId,
  getOneShoppingCart,
  getOneShoppingCartById,
} from "@/modules/shopping-cart/api/shopping-cart-api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { isAxios401 } from "@/modules/shared/components/axios";
import { deleteAuth } from "@/modules/auth/util/auth-storage";
import { useLocation, useNavigate } from "react-router-dom";
import { AxiosError } from "axios";
import { CreateShoppingCartResponseDto } from "../dtos/create-shopping-cart-response";

export function useOneShoppingCart(orderNumber: string) {
  const queryKey = ["shopping-carts", orderNumber] as const;

  return [
    useQuery({
      queryKey,
      queryFn: () => getOneShoppingCart(orderNumber).catch(() => null),
      refetchOnWindowFocus: false,
    }),
    queryKey,
  ] as const;
}

export function useActiveShoppingCartId() {
  const queryKey = ["shopping-carts", "active"] as const;

  return [
    useQuery({
      queryKey,
      queryFn: () => getActiveShoppingCartId().catch(() => null),
    }),
    queryKey,
  ] as const;
}

export function useOneShoppingCartById(shoppingCartId: string) {
  const queryKey = ["shopping-carts", "by-id", shoppingCartId] as const;

  return [
    useQuery({
      queryKey,
      queryFn: () => getOneShoppingCartById(shoppingCartId),
      refetchOnWindowFocus: false,
    }),
    queryKey,
  ] as const;
}

interface UseCreateShoppingCartV2Options {
  onSuccess?: (response: CreateShoppingCartResponseDto) => void;
}

export function useCreateShoppingCartV2({
  onSuccess,
}: UseCreateShoppingCartV2Options = {}) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  return useMutation({
    mutationFn: createShoppingCartV2,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["shopping-carts"] });
      onSuccess?.(response);
    },
    onError: (error) => {
      if (
        error instanceof AxiosError &&
        error.response?.status === 400 &&
        error.response?.data.errors
      ) {
        Object.values(
          error.response.data.errors as Record<string, string[]>,
        ).forEach((fieldErrors) =>
          toast({
            title: "Error de compra",
            description: fieldErrors[0],
            className: "bg-red-500 text-white",
          }),
        );
      } else if (isAxios401(error)) {
        toast({
          title: "Error de compra",
          description: "Debes iniciar sesión para continuar",
          className: "bg-red-500 text-white",
          onClick: () => {
            deleteAuth();
            navigate("/login", { state: { redirectTo: location.pathname } });
          },
        });
      } else {
        toast({
          title: "Error de compra",
          description: "Ha ocurrido un error, inténtalo de nuevo",
          className: "bg-red-500 text-white",
        });
      }
    },
  });
}
