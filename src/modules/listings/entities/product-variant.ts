import { booleanFromNumber } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";
import { AttributeOptionWithAttribute } from "./attribute";

// ProductVariant (isActive as 0/1)
export const ProductVariant = z.object({
  id: z.number().int(),
  stock: z.number().int(),
  attributeOptions: z.array(AttributeOptionWithAttribute),
  isActive: booleanFromNumber,
  externalId: z.string().nullable(),
});

export type ProductVariant = z.infer<typeof ProductVariant>;
