import DrawerCard from "@/modules/shared/components/ui/drawer-card";
import PaymentStatusBadge from "@/modules/shared/components/ui/payment-status-badge";
import { Separator } from "@/modules/shared/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/modules/shared/components/ui/sheet";
import OrderStatusBadge from "@/modules/shared/components/ui/status-state-badge";
import { cn, formatDowMonthYear, formatMoney } from "@/modules/shared/lib";
import { Link } from "react-router-dom";
import { useOneOrderQuery } from "../../queries/orders-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { match, P } from "ts-pattern";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { CiImageOn } from "react-icons/ci";

export interface OrderSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
}

const OrderSheet = ({ open, onOpenChange, orderId }: OrderSheetProps) => {
  const [oneOrderQueryResult] = useOneOrderQuery(orderId);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full md:w-[600px] sm:max-w-none overflow-y-auto overflow-x-hidden">
        <QueryMatcher queryResult={oneOrderQueryResult}>
          {(order) => (
            <>
              <SheetHeader>
                <SheetTitle className="text-base text-center">
                  Orden #{order.orderNumber}
                </SheetTitle>
                <SheetDescription className="text-center">
                  <span className="block">
                    {formatDowMonthYear(order.createdAt)}
                  </span>
                  <span className="block">{formatMoney(order.total)}</span>
                </SheetDescription>
              </SheetHeader>

              <Separator className="my-4" />

              <div>
                <DrawerCard>
                  <DrawerCard.Title>Detalles</DrawerCard.Title>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <p className="font-semibold">Estado</p>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold">Estado del pago</p>
                      <PaymentStatusBadge status={order.payment.status} />
                    </div>

                    <div className="space-y-1 col-span-2">
                      {match(order.shipping)
                        .with(
                          { type: "pickup", pickupAddress: P.select() },
                          (address) => (
                            <>
                              <p className="font-semibold">
                                Dirección de retiro
                              </p>
                              <p>
                                {address.lineOne} {address.lineTwo},{" "}
                                {address.city.name} - {address.postalCode}
                              </p>
                            </>
                          )
                        )
                        .with(
                          { type: "shipping", shippingAddress: P.select() },
                          (address) => (
                            <>
                              <p className="font-semibold">
                                Dirección de envío
                              </p>
                              <p>
                                {address.lineOne} {address.lineTwo},{" "}
                                {address.city.name} - {address.postalCode}
                              </p>
                            </>
                          )
                        )
                        .exhaustive()}
                    </div>

                    <div className="space-y-1">
                      <p className="font-semibold">Método de pago</p>
                      {match(order.payment.type)
                        .with("mercado_pago", () => <p>Mercado pago</p>)
                        .exhaustive()}
                    </div>

                    <div className="space-y-1">
                      <p className="font-semibold">Envio</p>
                      {match(order.shipping)
                        .with({ type: "pickup" }, () => <p>Retira en tienda</p>)
                        .with({ type: "shipping" }, () => (
                          <p>
                            <Link
                              to={`/mi-cuenta/mis-envios?id=${order.shipping.id}`}
                              className="text-primary"
                            >
                              Ir al envio
                            </Link>
                          </p>
                        ))
                        .exhaustive()}
                    </div>

                    <div className="space-y-1 col-span-2">
                      <p className="font-semibold">Tienda</p>
                      <div className="flex items-center space-x-2">
                        <img
                          src={order.store.logo}
                          alt=""
                          className="w-14 h-14"
                        />
                        <p>{order.store.name}</p>
                      </div>
                    </div>
                  </div>
                </DrawerCard>

                <DrawerCard>
                  <DrawerCard.Title>Resumen</DrawerCard.Title>

                  {order.items.map((item) => (
                    <div
                      key={item.itemNumber}
                      className="grid grid-cols-[25px_minmax(0,_1fr)_150px_75px]"
                    >
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={item.logo}
                              target="_blank"
                              className="cursor-pointer text-blue-500"
                            >
                              <CiImageOn className="text-xl" />
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Ver logo</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                      <div className="block">
                        <p>{item.productName}</p>
                        {item.variantAttributes.map((attribute) => (
                          <p
                            key={attribute.attributeId}
                            className="text-gray-600 flex items-center gap-2"
                          >
                            {attribute.attributeName}:{" "}
                            <span
                              title={attribute.optionName}
                              className={cn({
                                "w-4 h-4 inline-block rounded-sm":
                                  attribute.attributeType === "color",
                              })}
                              style={{
                                backgroundColor:
                                  attribute.attributeType === "color"
                                    ? attribute.optionValue
                                    : undefined,
                              }}
                            >
                              {attribute.attributeType === "color"
                                ? null
                                : attribute.optionValue}
                            </span>
                          </p>
                        ))}
                        <p className="italic">
                          <span className="font-semibold">Técnica:</span>{" "}
                          {item.printingTechnique.name}
                        </p>
                        <p className="italic">
                          <span className="font-semibold">
                            Posición del logo:
                          </span>{" "}
                          {item.logoPosition.name}
                        </p>
                        {item.notes && (
                          <p className="italic">
                            <span className="font-semibold">
                              Notas de personalización:
                            </span>{" "}
                            {item.notes}
                          </p>
                        )}
                      </div>
                      <span className="text-ellipsis text-center">
                        {item.quantity} u. &times;{" "}
                        {formatMoney(item.productPrice)}
                      </span>
                      <span className="text-right">
                        {formatMoney(item.productPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <Separator className="my-4" />
                  <div className="space-y-1">
                    <p className="text-right">
                      Subtotal {formatMoney(order.subTotal)}
                    </p>
                    <p className="text-right">
                      Costo de envío {formatMoney(order.shippingCost)}
                    </p>
                    <p className="text-right">
                      Total {formatMoney(order.total)}
                    </p>
                  </div>
                </DrawerCard>
              </div>
            </>
          )}
        </QueryMatcher>
      </SheetContent>
    </Sheet>
  );
};

export default OrderSheet;
