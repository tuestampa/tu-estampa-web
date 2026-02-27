import { StorePaymentProcessorError } from "@/modules/payments/errors/store-payment-processor-error";
import { ProductNotFound } from "@/modules/products/errors/product-not-found";
import { OrderNotFound } from "@/modules/shipping/errors/order-not-found";
import { ShippingProviderError } from "@/modules/shipping/errors/shipping-provider-error";
import { ShippingRateNotFound } from "@/modules/shipping/errors/shipping-rate-not-found";
import { ShoppingCartNotActive } from "@/modules/shopping-cart/errors/shopping-cart-not-active";
import { ShoppingCartNotFound } from "@/modules/shopping-cart/errors/shopping-cart-not-found";
import { z } from "zod";

/** Union total de errores del endpoint checkout */
export const CheckoutOrderError = z.union([
  ShoppingCartNotFound,
  ShoppingCartNotActive,
  StorePaymentProcessorError,
  OrderNotFound,
  ShippingRateNotFound,
  ShippingProviderError,
  ProductNotFound,
]);
export type CheckoutOrderError = z.infer<typeof CheckoutOrderError>;
