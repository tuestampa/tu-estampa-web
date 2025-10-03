import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import CircularSpinner from "@/modules/shared/components/ui/circular-spinner";
import { useActiveShoppingCartId } from "@/modules/shopping-cart/queries/shopping-cart-queries";
import { ReloadIcon } from "@radix-ui/react-icons";
import { IoMdCart } from "react-icons/io";
import { Link } from "react-router-dom";

export default function ShoppingCartLink() {
  const [queryResult] = useActiveShoppingCartId();

  return (
    <QueryMatcher
      queryResult={queryResult}
      loadingFallback={<CircularSpinner className="text-2xl" />}
      errorFallback={({ refetch }) => (
        <button type="button" onClick={refetch}>
          <ReloadIcon className="h-5 w-5 text-primary" />
        </button>
      )}
    >
      {(shoppingCart) => (
        <Link
          to={
            shoppingCart
              ? `/${shoppingCart.orderNumber}/checkout`
              : "/carrito-vacio"
          }
          title="Ir al carrito"
        >
          <IoMdCart className="text-primary text-xl sm:text-2xl" />
        </Link>
      )}
    </QueryMatcher>
  );
}
