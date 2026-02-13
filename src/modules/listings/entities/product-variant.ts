import { booleanFromNumber } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";
import { AttributeOptionWithAttribute } from "./attribute";
import { ProductVariantId } from "../value-objects/product-variant-id";

// ProductVariant (isActive as 0/1)
export const ProductVariant = z.object({
  id: ProductVariantId,
  stock: z.number().int(),
  attributeOptions: z.array(AttributeOptionWithAttribute),
  isActive: booleanFromNumber,
  externalId: z.string().nullable(),
});

export type ProductVariant = z.infer<typeof ProductVariant>;
