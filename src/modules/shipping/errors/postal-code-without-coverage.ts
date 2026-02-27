import { z } from "zod";

export const PostalCodeWithoutCoverage = z.object({
  _tag: z.literal("src/shipping/errors/PostalCodeWithoutCoverage"),
  fromPostalCode: z.string(),
  toPostalCode: z.string(),
});
