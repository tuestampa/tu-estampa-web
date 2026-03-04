import {
  createShoppingCartV2,
  getActiveShoppingCartId,
  getOneShoppingCart,
  getOneShoppingCartById,
} from "@/modules/shopping-cart/api/shopping-cart-api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { deleteAuth } from "@/modules/auth/util/auth-storage";
import { useLocation, useNavigate } from "react-router-dom";
import { CreateShoppingCartResponseDto } from "../dtos/create-shopping-cart-response";
import { handleParsedError } from "@/modules/shared/util/handle-parsed-error";
import { CreateShoppingCartError } from "@/modules/shopping-cart/errors/create-shopping-cart-error";
import { exhaustiveSwitch } from "@/modules/shared/lib";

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
    onError: handleParsedError(CreateShoppingCartError, (error) => {
      switch (error._tag) {
        case "UnknownError":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description: "Ha ocurrido un error, inténtalo de nuevo.",
          });
          return;

        case "Unauthorized":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description: "Debes iniciar sesión para continuar.",
          });
          deleteAuth();
          navigate("/login", { state: { redirectTo: location.pathname } });
          return;

        case "src/products/errors/ProductNotFound":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description: "El producto no fue encontrado.",
          });
          return;

        case "src/shopping-cart/errors/QuantityBelowMinimum":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description: `La cantidad mínima para este producto es ${error.minimumQuantity}.`,
          });
          return;

        case "src/shopping-cart/errors/PrintingTechniqueNotAllowedInProduct":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description:
              "La técnica de impresión no está permitida para este producto.",
          });
          return;

        case "src/shopping-cart/errors/PrintingTechniqueNotAllowedInProductPrintingArea":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description:
              "La técnica de impresión no está permitida en esta área de impresión.",
          });
          return;

        case "src/shopping-cart/errors/ProductPrintingAreaNotAllowedInProduct":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description:
              "El área de impresión no está permitida para este producto.",
          });
          return;

        case "src/http/util/http-response/InternalServerError":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description:
              "Error interno del servidor, inténtalo de nuevo más tarde.",
          });
          return;

        case "HttpApiDecodeError":
          toast({
            variant: "destructive",
            title: "Error de compra",
            description:
              "Datos inválidos, verifica la información e intenta de nuevo.",
          });
          return;

        default:
          exhaustiveSwitch(error);
      }
    }),
  });
}
