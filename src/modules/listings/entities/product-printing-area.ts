import { PrintingTechniqueId } from "@/modules/printing-techniques/dtos/printing-technique";
import {
  jsonArray,
  numberFromString,
} from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";
import { ProductId } from "../value-objects/product-id";

export const ProductPrintingAreaId = z
  .string()
  .uuid()
  .brand("ProductPrintingAreaId");
export type ProductPrintingAreaId = z.infer<typeof ProductPrintingAreaId>;

// ProductPrintingArea (widths/heights come as strings, printingTechniqueIds as JSON string)
export const ProductPrintingArea = z.object({
  id: ProductPrintingAreaId,
  name: z.string().min(1),
  widthInCentimeters: numberFromString,
  heightInCentimeters: numberFromString,
  imageUrl: z.string(),
  productId: ProductId,
  printingTechniqueIds: jsonArray(PrintingTechniqueId),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ProductPrintingArea = z.infer<typeof ProductPrintingArea>;
