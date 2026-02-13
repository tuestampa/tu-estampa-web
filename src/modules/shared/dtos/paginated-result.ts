import { z } from "zod";

export interface PaginatedResult<T> {
  results: T[];
  page: number;
  size: number;
  total: number;
}

export const paginatedResult = <
  Output,
  Def extends z.ZodTypeDef = z.ZodTypeDef,
  Input = Output,
>(
  schema: z.ZodType<Output, Def, Input>,
) =>
  z.object({
    results: z.array(schema),
    page: z.number(),
    size: z.number().nullable(),
    total: z.number(),
  });
