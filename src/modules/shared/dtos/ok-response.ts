import { z } from "zod";

export interface OkResponse<T> {
  data: T;
}

export function okResponse<T>(schema: z.ZodType<T>) {
  return z.object({
    data: schema,
  });
}
