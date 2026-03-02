import { UnknownError } from "@/modules/shared/errors/unknown-error";
import { isAxiosError } from "axios";
import { z } from "zod";

export const handleParsedError =
  <TSchema extends z.ZodTypeAny>(
    schema: TSchema,
    callback: (error: z.infer<TSchema> | UnknownError) => void,
  ) =>
  (error: unknown) => {
    const candidate = isAxiosError(error) ? error.response?.data : error;
    const parsedError = schema.safeParse(candidate);

    if (parsedError.success) {
      callback(parsedError.data);
      return;
    }

    callback({
      _tag: "UnknownError",
      cause: error,
    } satisfies UnknownError);
  };
