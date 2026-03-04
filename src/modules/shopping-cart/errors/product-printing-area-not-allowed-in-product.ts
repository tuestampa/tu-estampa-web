import { ProductPrintingAreaId } from "@/modules/listings/entities/product-printing-area";
import { z } from "zod";

export const ProductPrintingAreaNotAllowedInProduct = z.object({
  _tag: z.literal(
    "src/shopping-cart/errors/ProductPrintingAreaNotAllowedInProduct",
  ),
  productPrintingAreaId: ProductPrintingAreaId,
});
