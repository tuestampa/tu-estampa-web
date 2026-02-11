import { getOneById } from "@/modules/listings/api/products-api";
import { ProductId } from "../value-objects/product-id";
import { useQuery } from "@tanstack/react-query";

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
