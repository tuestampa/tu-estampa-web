import { getOneById, getProducts } from "@/modules/listings/api/products-api";
import { ProductId } from "../value-objects/product-id";
import { useQuery } from "@tanstack/react-query";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export function useOneProductById(id: ProductId) {
  const queryKey = ["listings", "products", id] as const;

  return [
    useQuery({
      queryKey: queryKey,
      queryFn: () => getOneById(id),
    }),
    queryKey,
  ] as const;
}

export function useListingProductsQuery({ criteria }: ConfigWithCriteria) {
  const key = ["listings", "products", criteria] as const;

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

export type UseListingProductsQuery = ReturnType<typeof useListingProductsQuery>;

export namespace UseListingProductsQuery {
  export type Data = UseListingProductsQuery[0]["data"];
  export type Key = UseListingProductsQuery[1];
}
