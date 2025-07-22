import { z } from "zod";

export interface OkResponse<T> {
  data: T;
}

export function okResponse<Schema extends z.ZodTypeAny>(schema: Schema) {
  return z.object({
    data: schema,
  });
}
