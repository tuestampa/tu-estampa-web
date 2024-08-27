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
        "flex flex-col min-h-56 bg-white rounded-md border shadow-md text-gray-500 p-4 sm:p-6",
        className
      )}
    >
      <h3 className="flex items-center font-bold text-xl sm:text-2xl mb-4">
        <IoLocationOutline className="flex-shrink-0 mr-1 sm:mr-2" />
        {address.name}
      </h3>

      <div className="text-sm sm:text-base space-y-3 sm:space-y-4">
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
          <p className="font-semibold">Ciudad</p>
          <p>
            {address.city}, {address.country.name}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-end mt-auto">
        <Button type="button" variant="ghost" className="text-primary">
          <IoPencilSharp className="mr-1 sm:mr-2" />
          Editar
        </Button>
      </div>
    </div>
  );
};

export default AddressCard;
