import { checkoutV3 } from "@/modules/checkout/api/checkout-api";
import { CheckoutOrderError } from "@/modules/checkout/errors/checkout-error";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { exhaustiveSwitch } from "@/modules/shared/lib";
import { handleParsedError } from "@/modules/shared/util/handle-parsed-error";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function useCheckout() {
  const { toast } = useToast();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: checkoutV3,
    onSuccess: (response) => {
      if (response.initiatePaymentResult.providerInitPoint) {
        window
          .open(
            response.initiatePaymentResult.providerInitPoint,
            "_blank",
            "noopener,noreferrer",
          )
          ?.focus();
      }

      navigate("/mi-cuenta/pedidos");
    },
    onError: handleParsedError(CheckoutOrderError, (error) => {
      switch (error._tag) {
        case "UnknownError":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "Ocurrió un error al procesar el checkout. Intenta de nuevo más tarde.",
          });
          return;

        case "src/shopping-cart/errors/ShoppingCartNotFound":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "El carrito de compras no existe o ha expirado.",
          });
          return;

        case "src/shopping-cart/errors/ShoppingCartNotActive":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "El carrito de compras no está activo.",
          });
          return;

        case "src/payments/errors/PaymentProcessorNotConfiguredForStore":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "La tienda no tiene un procesador de pagos configurado.",
          });
          return;

        case "src/payments/errors/InvalidProviderResponse":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "El proveedor de pagos respondió con datos inválidos.",
          });
          return;

        case "src/payments/errors/ProviderUnavailable":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "El proveedor de pagos no está disponible en este momento.",
          });
          return;

        case "src/shipping/errors/OrderNotFound":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "No se encontró la orden para completar el checkout.",
          });
          return;

        case "src/shipping/errors/ShippingRateNotFound":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "No se encontró una tarifa de envío válida.",
          });
          return;

        case "src/shipping/errors/ShippingProviderUnavailableError":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "El proveedor de envíos no está disponible.",
          });
          return;

        case "src/shipping/errors/InvalidResponse":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "El proveedor de envíos devolvió una respuesta inválida.",
          });
          return;

        case "src/shipping/errors/DPDNotConfigured":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "La integración de envíos no está configurada para esta tienda.",
          });
          return;

        case "src/shipping/errors/InvalidOptions":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: "Las opciones de envío seleccionadas no son válidas.",
          });
          return;

        case "src/shipping/errors/PostalCodeWithoutCoverage":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "El código postal ingresado no tiene cobertura de envío.",
          });
          return;

        case "src/products/errors/ProductNotFound":
          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description:
              "Uno o más productos del carrito ya no están disponibles.",
          });
          return;

        default:
          exhaustiveSwitch(error);
      }
    }),
  });
}
