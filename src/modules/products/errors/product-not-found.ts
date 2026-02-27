import { ProductId } from "@/modules/listings/value-objects/product-id";
import { z } from "zod";

export const ProductNotFound = z.object({
  _tag: z.literal("src/products/errors/ProductNotFound"),
  message: z.string().optional().default("Producto no encontrado"),
  productId: ProductId.optional(),
});
