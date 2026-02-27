import { z } from "zod";

export const InvalidResponse = z.object({
  _tag: z.literal("src/shipping/errors/InvalidResponse"),
  cause: z.unknown().optional(),
});
