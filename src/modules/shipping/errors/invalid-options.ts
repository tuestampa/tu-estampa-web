import { z } from "zod";

export const InvalidOptions = z.object({
  _tag: z.literal("src/shipping/errors/InvalidOptions"),
  cause: z.unknown().optional(),
});
