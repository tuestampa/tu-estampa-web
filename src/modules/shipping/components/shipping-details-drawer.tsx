import DrawerCard from "@/modules/shared/components/ui/drawer-card";
import { Separator } from "@/modules/shared/components/ui/separator";
import { useShippingDetailsQuery } from "../queries/shipping-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { formatDowMonthYear, formatMoney } from "@/modules/shared/lib";
import { format } from "date-fns";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/modules/shared/components/ui/sheet";

export interface ShippingDetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shippingId: string;
}

const ShippingDetailsDrawer = ({
  open,
  onOpenChange,
  shippingId,
}: ShippingDetailsDrawerProps) => {
  const [shippingQueryResult] = useShippingDetailsQuery(shippingId);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full md:w-[600px] sm:max-w-none overflow-y-auto overflow-x-hidden">
        <QueryMatcher queryResult={shippingQueryResult}>
          {(shipping) =>
            shipping === null ? (
              <div className="text-center p-16">
                No se encontraron los detalles del envio
              </div>
            ) : (
              <>
                <SheetHeader>
                  <SheetTitle className="text-base text-center">
                    Orden #{shipping.order.orderNumber}
                  </SheetTitle>
                  <SheetDescription className="text-center">
                    <span className="block">
                      {formatDowMonthYear(shipping.order.createdAt)}
                    </span>
                    <span className="block">
                      {formatMoney(shipping.order.total)}
                    </span>
                  </SheetDescription>
                </SheetHeader>

                <Separator className="my-4" />

                <div className="px-4 pb-4">
                  <DrawerCard>
                    <DrawerCard.Title>Dirección de envio</DrawerCard.Title>

                    <div className="space-y-3">
                      <div className="flex">
                        <span className="w-32 shrink-0">Domicilio</span>
                        <span
                          className="truncate"
                          title={`${shipping.shippingInfo.lineOne} ${shipping.shippingInfo.lineTwo}`}
                        >
                          {shipping.shippingInfo.lineOne}
                          {shipping.shippingInfo.lineTwo}
                        </span>
                      </div>
                      <div className="flex">
                        <span className="w-32 shrink-0">Localidad</span>
                        <span
                          className="truncate"
                          title={shipping.shippingInfo.city}
                        >
                          {shipping.shippingInfo.city}
                        </span>
                      </div>
                      <div className="flex">
                        <span className="w-32 shrink-0">Código postal</span>
                        <span
                          className="truncate"
                          title={shipping.shippingInfo.postalCode}
                        >
                          {shipping.shippingInfo.postalCode}
                        </span>
                      </div>
                    </div>
                  </DrawerCard>

                  <DrawerCard>
                    <DrawerCard.Title>Seguimiento</DrawerCard.Title>

                    <div>
                      {shipping.tracking.map((trackingStep) => (
                        <div
                          key={trackingStep.date}
                          className="relative space-y-1 border-l border-gray-200 pl-4 pb-4 last-of-type:border-l-0"
                        >
                          <span className="block w-4 h-4 rounded-full absolute -left-2 top-0 bg-gray-200" />
                          <div className="flex justify-between font-semibold">
                            <span>
                              {format(trackingStep.date, "dd")} de{" "}
                              {format(trackingStep.date, "MMMM")}
                            </span>
                            <span className="font-normal text-xs">
                              {format(trackingStep.date, "HH:mm")} hrs.
                            </span>
                          </div>
                          <p className="block">{trackingStep.message}</p>
                        </div>
                      ))}
                    </div>
                  </DrawerCard>
                </div>
              </>
            )
          }
        </QueryMatcher>
      </SheetContent>
    </Sheet>
  );
};

export default ShippingDetailsDrawer;
