import { numberFromString } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";

export const PrintingTechniqueId = z
  .string()
  .uuid()
  .brand("PrintingTechniqueId");
export type PrintingTechniqueId = z.infer<typeof PrintingTechniqueId>;

export const PrintingTechnique = z.object({
  id: PrintingTechniqueId,
  name: z.string().min(1),
  description: z.string(),
  setupPrice: numberFromString,
  unitPrice: numberFromString,
  baseTime: z.number(),
  occupation: z.number(),
  dayFactor: z.number(),
  minUnitsForPrinting: z.number(),
});
export type PrintingTechnique = z.infer<typeof PrintingTechnique>;
