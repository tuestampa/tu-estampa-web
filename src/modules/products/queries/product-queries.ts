import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/products-api";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export function getProductsQuery({ criteria }: ConfigWithCriteria) {
  return useQuery({
    queryKey: ["products"],
    queryFn: () => getProducts({ criteria }),
  });
}
