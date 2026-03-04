import { z } from "zod";

export const HttpApiDecodeError = z.object({
  _tag: z.literal("HttpApiDecodeError"),
  issues: z.array(z.unknown()),
  message: z.string(),
});
