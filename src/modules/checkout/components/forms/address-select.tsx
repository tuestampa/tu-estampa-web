import { Address } from "@/modules/my-account/dtos/address";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { match, P } from "ts-pattern";

const AddressSelect = Select;
AddressSelect.displayName = "AddressSelect";

const AddressSelectContent = SelectContent;
AddressSelectContent.displayName = "AddressSelectContent";

const AddressSelectTrigger = ({ address }: { address?: Address }) => {
  return (
    <SelectTrigger className="text-left">
      {match(address)
        .with(P.nonNullable, (address) => <span>{address.name}</span>)
        .otherwise(() => (
          <SelectValue placeholder="Selecciona la dirección" />
        ))}
    </SelectTrigger>
  );
};

const AddressSelectItem = ({ address }: { address: Address }) => {
  return (
    <SelectItem key={address.id} value={address.id} className="space-y-1">
      <span className="block font-semibold">{address.name}</span>
      <span className="block">{address.lineOne}</span>
      {address.lineTwo && <span className="block">{address.lineTwo}</span>}
      <span className="block">
        {address.city.name}, {address.country.name}
      </span>
    </SelectItem>
  );
};

export default Object.assign(AddressSelect, {
  SelectTrigger: AddressSelectTrigger,
  SelectContent: AddressSelectContent,
  SelectItem: AddressSelectItem,
});
