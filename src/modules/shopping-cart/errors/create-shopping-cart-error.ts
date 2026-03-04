import { ProductNotFound } from "@/modules/products/errors/product-not-found";
import { HttpApiDecodeError } from "@/modules/shared/errors/http-api-decode-error";
import { InternalServerError } from "@/modules/shared/errors/internal-server-error";
import { UnauthorizedError } from "@/modules/shared/errors/unauthorized-error";
import { PrintingTechniqueNotAllowedInProduct } from "@/modules/shopping-cart/errors/printing-technique-not-allowed-in-product";
import { PrintingTechniqueNotAllowedInProductPrintingArea } from "@/modules/shopping-cart/errors/printing-technique-not-allowed-in-product-printing-area";
import { ProductPrintingAreaNotAllowedInProduct } from "@/modules/shopping-cart/errors/product-printing-area-not-allowed-in-product";
import { QuantityBelowMinimum } from "@/modules/shopping-cart/errors/quantity-below-minimum";
import { z } from "zod";

export const CreateShoppingCartError = z.discriminatedUnion("_tag", [
  ProductNotFound,
  QuantityBelowMinimum,
  PrintingTechniqueNotAllowedInProduct,
  PrintingTechniqueNotAllowedInProductPrintingArea,
  ProductPrintingAreaNotAllowedInProduct,
  UnauthorizedError,
  InternalServerError,
  HttpApiDecodeError,
]);
export type CreateShoppingCartError = z.infer<typeof CreateShoppingCartError>;
