import { OmitKeyof, UseQueryOptions } from "@tanstack/react-query";

export type OmitQueryFnFromQueryOptions<T extends UseQueryOptions<any>> =
  OmitKeyof<T, "queryFn" | "queryKey" | "queryHash" | "queryKeyHashFn">;
