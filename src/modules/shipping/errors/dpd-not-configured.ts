import { z } from "zod";

export const DPDNotConfigured = z.object({
  _tag: z.literal("src/shipping/errors/DPDNotConfigured"),
});
