import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { Badge } from "@/modules/shared/components/ui/badge";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/modules/shared/components/ui/dialog";
import { formatMoney } from "@/modules/shared/lib";
import { ShippingQuotationDto } from "@/modules/shipping/dtos/shipping-dtos";
import { useShippingQuotationsQuery } from "@/modules/shipping/queries/shipping-queries";
import { FaShippingFast } from "react-icons/fa";

export interface CheckoutShippingQuotationPickerProps {
  onSelect?: (quotation: ShippingQuotationDto) => void;
}

const CheckoutShippingQuotationPicker = ({
  onSelect,
}: CheckoutShippingQuotationPickerProps) => {
  // TODO: PASS ACTUAL DATA
  const [shippingQuotationsQueryResult] = useShippingQuotationsQuery({
    postalCode: "1109",
    provinceId: "C",
    productIds: ["04f22c5b-3016-489c-9778-5cb4a2381a31"],
    storeId: "1777210c-c436-4c1f-87e1-1c4afa8556cf",
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="text-sm text-blue-600">
          Seleccionar empresa de envio
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Empresas de envio</DialogTitle>
          <DialogDescription>Selecciona una cotización</DialogDescription>
        </DialogHeader>
        <QueryMatcher queryResult={shippingQuotationsQueryResult}>
          {(data) => (
            <div className="space-y-3">
              {data.quotations
                .sort((a, b) => a.value - b.value)
                .map((quotation, i) => (
                  <DialogClose key={i} asChild>
                    <div
                      className={[
                        "p-4 h-20",
                        "grid grid-cols-[40px_repeat(3,_minmax(0,_1fr))] items-center",
                        "border border-r-8 hover:border-r-gray-300 shadow hover:shadow-md rounded-md text-sm",
                        "transition",
                      ].join(" ")}
                      role="button"
                      onClick={() => onSelect?.(quotation)}
                    >
                      {/* <span> */}
                      <FaShippingFast className="text-xl text-gray-500" />
                      {/* </span> */}
                      <div className="space-y-1">
                        <p className="font-semibold leading-none">
                          {quotation.carrier.name}
                        </p>
                        {i === 0 && (
                          <Badge variant="success">Mejor precio</Badge>
                        )}
                      </div>
                      <p className="leading-none">
                        {quotation.deliveryHours} horas hábiles
                      </p>
                      <p className="leading-none font-semibold text-right text-xl">
                        {formatMoney(quotation.value)}
                      </p>
                    </div>
                  </DialogClose>
                ))}
            </div>
          )}
        </QueryMatcher>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="destructive">
              Cancelar
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutShippingQuotationPicker;
