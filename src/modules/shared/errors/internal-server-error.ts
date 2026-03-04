import { z } from "zod";

export const InternalServerError = z.object({
  _tag: z.literal("src/http/util/http-response/InternalServerError"),
  message: z.string().optional(),
});
