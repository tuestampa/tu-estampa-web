import { UnknownApiError } from "@/modules/shared/errors/unknown-api-error";
import { isAxiosError } from "axios";
import { z } from "zod";

export const handleApiError =
  <TSchema extends z.ZodTypeAny>(
    schema: TSchema,
    callback: (error: z.infer<TSchema> | UnknownApiError) => void,
  ) =>
  (error: unknown) => {
    const candidate = isAxiosError(error) ? error.response?.data : error;
    const parsedError = schema.safeParse(candidate);

    if (parsedError.success) {
      callback(parsedError.data);
      return;
    }

    callback(
      UnknownApiError.parse({
        _tag: "UnknownApiError",
        cause: error,
      }),
    );
  };
