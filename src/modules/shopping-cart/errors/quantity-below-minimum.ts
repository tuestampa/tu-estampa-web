import { ProductId } from "@/modules/listings/value-objects/product-id";
import { z } from "zod";

export const QuantityBelowMinimum = z.object({
  _tag: z.literal("src/shopping-cart/errors/QuantityBelowMinimum"),
  productId: ProductId,
  requestedQuantity: z.number().int(),
  minimumQuantity: z.number().int(),
});
