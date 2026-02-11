import { numberFromString } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";
import { ProductId } from "../value-objects/product-id";

export const ProductRangeDiscountId = z
  .string()
  .uuid()
  .brand("ProductRangeDiscountId");
export type ProductRangeDiscountId = z.infer<typeof ProductRangeDiscountId>;

// ProductRangeDiscount (discountPercentage comes as string)
export const ProductRangeDiscount = z.object({
  id: ProductRangeDiscountId,
  minQuantity: z.number().int().positive(),
  discountPercentage: numberFromString,
  productId: ProductId,
});

export type ProductRangeDiscount = z.infer<typeof ProductRangeDiscount>;
