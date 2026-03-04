import { PrintingTechniqueId } from "@/modules/printing-techniques/dtos/printing-technique";
import { z } from "zod";

export const PrintingTechniqueNotAllowedInProduct = z.object({
  _tag: z.literal(
    "src/shopping-cart/errors/PrintingTechniqueNotAllowedInProduct",
  ),
  printingTechniqueId: PrintingTechniqueId,
});
