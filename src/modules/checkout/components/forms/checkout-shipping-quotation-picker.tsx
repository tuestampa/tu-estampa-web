import QueryMatcher, {
  ErrorFallback,
} from "@/modules/shared/components/data-display/query-matcher";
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
import { QuoteShippingCostSchema } from "@/modules/shipping/zod-schemas/shipping-zod-schemas";
import { AxiosError } from "axios";
import { has } from "lodash";
import { FaShippingFast } from "react-icons/fa";

export interface CheckoutShippingQuotationPickerProps {
  onSelect?: (quotation: ShippingQuotationDto) => void;
  quotationsParams: QuoteShippingCostSchema;
}

const CheckoutShippingQuotationPicker = ({
  onSelect,
  quotationsParams,
}: CheckoutShippingQuotationPickerProps) => {
  const [shippingQuotationsQueryResult] =
    useShippingQuotationsQuery(quotationsParams);

  // FIX: I'm getting quotations for a list of items,
  // but since we only sell one item a time
  // I'm gonna get the biggest manufacturing days property
  // const biggestManufacturingDays = [...quotationsParams.items].sort(
  //   (a, b) => b.manufacturingDays - a.manufacturingDays
  // )[0].manufacturingDays;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="text-sm text-blue-600">
          Seleccionar empresa de envio
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Empresas de envio</DialogTitle>
          <DialogDescription>Selecciona una cotización</DialogDescription>
        </DialogHeader>
        <QueryMatcher
          queryResult={shippingQuotationsQueryResult}
          errorFallback={({ error, ...props }) => {
            const axiosError = error as AxiosError;

            if (
              axiosError.response?.status === 400 &&
              has(axiosError.response, "data.errors.storeId")
            ) {
              return (
                <p className="text-lg italic text-center py-6">
                  Esta tienda no tiene empresas envío asociadas, solo permite
                  recojer el paquete en tienda
                </p>
              );
            }

            return <ErrorFallback {...props} />;
          }}
        >
          {(data) => (
            <div className="space-y-3">
              {data.quotations.length === 0 ? (
                <p className="text-lg italic text-center py-6">
                  No se encontrarón empresas de envío para la dirección
                  seleccionada, escoge una diferente o selecciona "Retirar en
                  tienda"
                </p>
              ) : (
                [...data.quotations]
                  .sort((a, b) => a.valueWithFee - b.valueWithFee)
                  .map((quotation, i) => (
                    <DialogClose key={i} asChild>
                      <div
                        className={[
                          "p-4 h-20",
                          "grid grid-cols-[40px_minmax(0,_1fr)_minmax(0,_2fr)_minmax(0,_1fr)] items-center",
                          "border border-r-8 hover:border-r-gray-300 shadow hover:shadow-md rounded-md text-sm",
                          "transition",
                        ].join(" ")}
                        role="button"
                        onClick={() => onSelect?.(quotation)}
                      >
                        <FaShippingFast className="text-xl text-gray-500" />
                        <div className="space-y-1">
                          <p className="font-semibold leading-none">
                            {quotation.carrier.name}
                          </p>
                          {i === 0 && (
                            <Badge variant="success">Mejor precio</Badge>
                          )}
                        </div>
                        <p className="leading-none">
                          {/* {biggestManufacturingDays} días de fabricación +{" "} */}
                          {quotation.deliveryHours} horas hábiles
                        </p>
                        <p className="leading-none font-semibold text-right text-xl">
                          {formatMoney(quotation.valueWithFee)}
                        </p>
                      </div>
                    </DialogClose>
                  ))
              )}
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
