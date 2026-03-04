import { PrintingTechniqueId } from "@/modules/printing-techniques/dtos/printing-technique";
import { z } from "zod";

export const PrintingTechniqueNotAllowedInProductPrintingArea = z.object({
  _tag: z.literal(
    "src/shopping-cart/errors/PrintingTechniqueNotAllowedInProductPrintingArea",
  ),
  printingTechniqueId: PrintingTechniqueId,
});
