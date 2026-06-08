import { Button } from "@/modules/shared/components/ui/button";
import { FaRegCircleCheck, FaRegClock } from "react-icons/fa6";
import { IoWarningOutline } from "react-icons/io5";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { match } from "ts-pattern";
import { z } from "zod";
import { useEffect, useRef } from "react";
import { useOneShoppingCart } from "@/modules/shopping-cart/queries/shopping-cart-queries";
import { trackPixelEvent } from "@/modules/shared/lib/meta-pixel";

const querySchema = z.object({
  orderNumber: z.string().min(1),
  type: z.enum(["success", "failure", "pending"]),
});

const PostPayment = () => {
  const [searchParams] = useSearchParams();

  const parsedQuerySchema = querySchema.safeParse({
    orderNumber: searchParams.get("external_reference"),
    type: searchParams.get("type"),
  });

  const orderNumber = parsedQuerySchema.success
    ? parsedQuerySchema.data.orderNumber
    : "";
  const queryType = parsedQuerySchema.success
    ? parsedQuerySchema.data.type
    : null;
  const [shoppingCartResult] = useOneShoppingCart(orderNumber);
  const purchaseTrackedRef = useRef(false);

  useEffect(() => {
    if (purchaseTrackedRef.current) return;
    if (queryType !== "success") return;
    if (shoppingCartResult.status !== "success") return;
    const cart = shoppingCartResult.data;
    if (!cart) return;
    purchaseTrackedRef.current = true;
    trackPixelEvent("Purchase", {
      content_ids: cart.items.map((item) => item.productId),
      contents: cart.items.map((item) => ({
        id: item.productId,
        quantity: item.quantity,
      })),
      currency: "ARS",
      value: cart.total,
      num_items: cart.items.reduce((acc, item) => acc + item.quantity, 0),
    });
  }, [queryType, shoppingCartResult.status, shoppingCartResult.data]);

  if (!parsedQuerySchema.success) {
    return <Navigate to="/" />;
  }

  return (
    <div className="container">
      <div className="my-28 flex flex-col items-center space-y-2">
        {match(parsedQuerySchema.data)
          .with({ type: "success" }, () => (
            <>
              <FaRegCircleCheck className="text-9xl text-success" />
              <p className="font-semibold text-lg">Pago completado!</p>
            </>
          ))
          .with({ type: "failure" }, () => (
            <>
              <IoWarningOutline className="text-9xl text-red-500" />
              <p className="font-semibold text-lg">El pago no se completo.</p>
            </>
          ))
          .with({ type: "pending" }, () => (
            <>
              <FaRegClock className="text-9xl text-yellow-500" />
              <p className="font-semibold text-lg">El pago sigue pendiente.</p>
            </>
          ))
          .exhaustive()}

        <Link
          to={`/mi-cuenta/pedidos?orderNumber=${parsedQuerySchema.data.orderNumber}`}
        >
          <Button type="button" variant="link">
            Ir al pedido
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PostPayment;
