import { z } from "zod";

export interface OkResponse<T> {
  data: T;
}

export function okResponse<
  Output,
  Def extends z.ZodTypeDef = z.ZodTypeDef,
  Input = Output,
>(schema: z.ZodType<Output, Def, Input>) {
  return z.object({ data: schema });
}
