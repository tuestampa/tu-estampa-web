import { useParams } from "react-router";
import { z } from "zod";

export class InvalidParamsError extends Error {}

export function useValidatedParams<
  T extends z.ZodType<Record<string, any>, any, any>
>(schema: T) {
  const params = useParams();

  const parsedParams = schema.safeParse(params);

  if (!parsedParams.success) {
    throw new InvalidParamsError("Invalid parameters provided in the URL.");
  }

  return parsedParams.data as z.infer<T>;
}
