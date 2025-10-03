import { getActiveShoppingCartId, getOneShoppingCart } from "@/modules/shopping-cart/api/shopping-cart-api";
import { useQuery } from "@tanstack/react-query";

export function useOneShoppingCart(orderNumber: string) {
  const queryKey = ["shopping-carts", orderNumber] as const;

  return [
    useQuery({
      queryKey,
      queryFn: () => getOneShoppingCart(orderNumber).catch(() => null),
      refetchOnWindowFocus: false,
    }),
    queryKey,
  ] as const;
}

export function useActiveShoppingCartId() {
  const queryKey = ["shopping-carts", "active"] as const;

  return [
    useQuery({
      queryKey,
      queryFn: () => getActiveShoppingCartId().catch(() => null),
    }),
    queryKey,
  ] as const;
}