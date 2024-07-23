import { useQuery } from "@tanstack/react-query";
import { getProductDetails, getProducts } from "../api/products-api";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export function getProductsQuery({ criteria }: ConfigWithCriteria) {
  return useQuery({
    queryKey: ["products", criteria],
    queryFn: async () => {
      const res = await getProducts({ criteria });

      return {
        ...res,
        totalPages: criteria?.size
          ? Math.floor(res.total / (criteria.size || res.total))
          : 0,
      };
    },
  });
}

export function getProductDetailsQuery(id: string) {
  return useQuery({
    queryKey: ["products", id],
    queryFn: () => getProductDetails(id),
  });
}
