import { UnknownError } from "@/modules/shared/errors/unknown-error";
import {
  QueryClient,
  QueryKey,
  useQuery,
  UseQueryOptions,
} from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { z } from "zod";

export function useQueryWithParsedError<
  TErrorSchema extends z.ZodTypeAny,
  TQueryFnData = unknown,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(
  options: UseQueryOptions<
    TQueryFnData,
    z.infer<TErrorSchema> | UnknownError,
    TData,
    TQueryKey
  > & { errorSchema: TErrorSchema },
  queryClient?: QueryClient,
) {
  const { errorSchema, queryFn, ...restOptions } = options;

  return useQuery(
    {
      ...restOptions,
      queryFn:
        typeof queryFn === "function"
          ? async (context) => {
              try {
                return await queryFn(context);
              } catch (error) {
                const candidate = isAxiosError(error)
                  ? error.response?.data
                  : error;
                const parsedError = errorSchema.safeParse(candidate);

                if (parsedError.success) {
                  throw parsedError.data;
                }

                throw {
                  _tag: "UnknownError",
                  cause: error,
                } satisfies UnknownError;
              }
            }
          : queryFn,
    },
    queryClient,
  );
}
