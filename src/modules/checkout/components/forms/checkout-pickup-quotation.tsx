import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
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
import { usePickupQuotationQuery } from "@/modules/shipping/queries/shipping-queries";

export interface CheckoutPickupQuotationProps {
  storeId: string;
}

const CheckoutPickupQuotation = ({ storeId }: CheckoutPickupQuotationProps) => {
  const [pickupQuotationQueryResult] = usePickupQuotationQuery({
    storeId,
  });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button type="button" className="text-sm text-blue-600">
          Ver dirección de la tienda
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Retiro en tienda</DialogTitle>
          <DialogDescription>
            Dirección de la tienda donde se debe buscar el producto
          </DialogDescription>
        </DialogHeader>
        <QueryMatcher queryResult={pickupQuotationQueryResult}>
          {(data) => (
            <div className="text-sm space-y-3">
              <div>
                <p className="font-semibold">Dirección</p>
                <p>Los guayos II Manzana f5 casa 6</p>
                <p>{data.storeAddress.lineOne}</p>
              </div>
              {data.storeAddress.lineTwo && (
                <div>
                  <p className="font-semibold">Calle</p>
                  <p>{data.storeAddress.lineTwo}</p>
                </div>
              )}
              <div>
                <p className="font-semibold">Código postal</p>
                <p>{data.storeAddress.postalCode}</p>
              </div>
              <div>
                <p className="font-semibold">Ciudad</p>
                <p>{data.storeAddress.city.name}</p>
              </div>
            </div>
          )}
        </QueryMatcher>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button">Aceptar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutPickupQuotation;
