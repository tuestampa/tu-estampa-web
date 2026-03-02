import { z } from "zod";

export const UnknownError = z.object({
  _tag: z.literal("UnknownError"),
  cause: z.unknown(),
});
export type UnknownError = z.infer<typeof UnknownError>;
