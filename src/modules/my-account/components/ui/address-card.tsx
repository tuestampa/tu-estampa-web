import { cn } from "@/modules/shared/lib";
import { IoLocationOutline, IoPencilSharp } from "react-icons/io5";
import { Address } from "../../dtos/address";
import { Button } from "@/modules/shared/components/ui/button";

interface AddressCardProps {
  address: Address;
  className?: string;
}

const AddressCard: React.FC<AddressCardProps> = ({ className, address }) => {
  return (
    <div
      className={cn(
        "flex flex-col min-h-56 bg-white rounded-md border shadow-md text-gray-500 p-4",
        className
      )}
    >
      <h3 className="flex items-center font-bold text-2xl mb-4">
        <IoLocationOutline className="flex-shrink-0 mr-1" />
        {address.name}
      </h3>

      <div className="text-sm space-y-3">
        <div>
          <p className="font-semibold">Dirección</p>
          <p>{address.lineOne}</p>
        </div>
        {address.lineTwo && (
          <div>
            <p className="font-semibold">Calle</p>
            <p>{address.lineTwo}</p>
          </div>
        )}
        <div>
          <p className="font-semibold">Código postal</p>
          <p>{address.postalCode}</p>
        </div>
        <div>
          <p className="font-semibold">Ciudad</p>
          <p>
            {address.city}, {address.country.name}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-end cursor-pointer text-primary mt-auto">
        <Button type="button" variant="ghost">
          <IoPencilSharp className="mr-1" />
          Editar
        </Button>
      </div>
    </div>
  );
};

export default AddressCard;
