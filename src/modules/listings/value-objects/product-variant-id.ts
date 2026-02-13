import { z } from "zod";

export const ProductVariantId = z.number().int().brand("ProductVariantId");

export type ProductVariantId = z.infer<typeof ProductVariantId>;
