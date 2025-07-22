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
import { ShoppingCartDto } from "@/modules/shopping-cart/dtos/shopping-cart-dtos";

export interface CheckoutPickupAddressDialogProps {
  store: ShoppingCartDto["store"];
}

const CheckoutPickupAddressDialog = ({
  store,
}: CheckoutPickupAddressDialogProps) => {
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
            Dirección de la tienda donde se debe retirar el producto
          </DialogDescription>
        </DialogHeader>
        <div className="text-sm space-y-3">
          <div>
            <p className="font-semibold">Tienda</p>
            <p>{store.name}</p>
          </div>
          <div>
            <p className="font-semibold">Dirección</p>
            <p>{store.address.lineOne}</p>
          </div>
          {store.address.lineTwo && (
            <div>
              <p className="font-semibold">Calle</p>
              <p>{store.address.lineTwo}</p>
            </div>
          )}
          <div>
            <p className="font-semibold">Código postal</p>
            <p>{store.address.postalCode}</p>
          </div>
          <div>
            <p className="font-semibold">Ciudad</p>
            <p>{store.address.city.name}</p>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button">Aceptar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutPickupAddressDialog;
