import { PrintingTechnique } from "@/modules/printing-techniques/dtos/printing-technique";
import { numberFromString } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";

export const ProductPrintingTechniqueConfigId = z
  .string()
  .uuid()
  .brand("ProductPrintingTechniqueConfigId");
export type ProductPrintingTechniqueConfigId = z.infer<
  typeof ProductPrintingTechniqueConfigId
>;

export const ProductPrintingTechniqueConfig = z.object({
  id: ProductPrintingTechniqueConfigId,
  setupPrice: numberFromString,
  unitPrice: numberFromString,
  baseTime: z.number(),
  occupation: z.number(),
  dayFactor: z.number(),
  minUnitsForPrinting: z.number(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  printingTechniqueId: PrintingTechnique.shape.id,
  printingTechniqueName: PrintingTechnique.shape.name,
  printingTechniqueDescription: PrintingTechnique.shape.description,
});
export type ProductPrintingTechniqueConfig = z.infer<
  typeof ProductPrintingTechniqueConfig
>;
