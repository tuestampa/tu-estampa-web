import { z } from "zod";

export const UnauthorizedError = z.object({
  _tag: z.literal("Unauthorized"),
});
