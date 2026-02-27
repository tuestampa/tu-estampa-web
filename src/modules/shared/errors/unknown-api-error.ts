import { z } from "zod";

export const UnknownApiError = z.object({
  _tag: z.literal("UnknownApiError"),
  cause: z.unknown(),
});
export type UnknownApiError = z.infer<typeof UnknownApiError>;
