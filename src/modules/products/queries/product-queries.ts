import { useQuery } from "@tanstack/react-query";
import {
  getLogoPositions,
  getProductDetails,
  getProductFilters,
  getProducts,
} from "../api/products-api";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export function useProductsQuery({ criteria }: ConfigWithCriteria) {
  const key = ["products", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: async () => {
        const res = await getProducts({ criteria });

        return {
          ...res,
          totalPages: criteria?.size
            ? Math.floor(res.total / (criteria.size || res.total))
            : 0,
        };
      },
    }),
    key,
  ] as const;
}

export type UseProductsQuery = ReturnType<typeof useProductsQuery>;

export namespace UseProductsQuery {
  export type Data = UseProductsQuery[0]["data"];
  export type Key = UseProductsQuery[1];
}

export function getProductDetailsQuery(
  id: string,
  {
    onSuccess,
  }: {
    onSuccess?: (
      data: Awaited<ReturnType<typeof getProductDetails>> | null
    ) => void;
  } = {}
) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: async () => {
      const res = await getProductDetails(id).catch(() => null);

      onSuccess?.(res);

      return res;
    },
    refetchOnWindowFocus: false,
  });
}

export function useLogoPositionsQuery({ criteria }: ConfigWithCriteria = {}) {
  const key = ["logoPositions", criteria] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getLogoPositions({ criteria }),
    }),
    key,
  ] as const;
}

export function useProductFiltersQuery() {
  const key = ["productFilters"] as const;

  return [
    useQuery({
      queryKey: key,
      queryFn: () => getProductFilters(),
    }),
    key,
  ] as const;
}
