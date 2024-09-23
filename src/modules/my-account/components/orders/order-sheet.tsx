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
import { formatDowMonthYear, formatMoney } from "@/modules/shared/lib";
import { Link } from "react-router-dom";

export interface OrderSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const OrderSheet = ({ open, onOpenChange }: OrderSheetProps) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[500px] sm:max-w-none overflow-y-auto overflow-x-hidden">
        <SheetHeader>
          <SheetTitle className="text-base text-center">
            Orden #0000000001
          </SheetTitle>
          <SheetDescription className="text-center">
            <span className="block">
              {formatDowMonthYear("2024-09-23 12:00:00")}
            </span>
            <span className="block">{formatMoney(5514.2)}</span>
          </SheetDescription>
        </SheetHeader>

        <Separator className="my-4" />

        <div>
          <DrawerCard>
            <DrawerCard.Title>Detalles</DrawerCard.Title>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <p className="font-semibold">Estado</p>
                <OrderStatusBadge status="completed" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold">Estado del pago</p>
                <PaymentStatusBadge status="approved" />
              </div>

              <div className="space-y-1 col-span-2">
                <p className="font-semibold">Dirección de facturación</p>
                <p>
                  Los guayos II calle las hortencias, Capital Federal - 1109
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-semibold">Método de pago</p>
                <p>Mercado pago</p>
              </div>

              <div className="space-y-1">
                <p className="font-semibold">Envio</p>
                <p>
                  <Link
                    to={`/mi-cuenta/mis-envios?${"asdfasdf-asdf-asdf-asdf"}`}
                    className="text-primary"
                  >
                    Ir al envio
                  </Link>
                </p>
              </div>
            </div>
          </DrawerCard>

          <DrawerCard>
            <DrawerCard.Title>Productos</DrawerCard.Title>

            <div className="grid grid-cols-[25px_minmax(0,_1fr)_75px]">
              <span>3</span>
              <span className="block truncate">El producto</span>
              <span className="text-right">$55545.40</span>
            </div>
            <Separator className="my-4" />
            <div className="space-y-1">
              <p className="text-right">Subtotal $4121.55</p>
              <p className="text-right">Costode envío $4121.55</p>
              <p className="text-right">Total $4121.55</p>
            </div>
          </DrawerCard>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default OrderSheet;
