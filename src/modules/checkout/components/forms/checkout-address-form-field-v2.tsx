import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";
import AddressSelect from "./address-select";
import { useAddressesQuery } from "@/modules/my-account/queries/address-queries";
import { Address } from "@/modules/my-account/dtos/address";

export interface CheckoutAddressFormFieldV2Props
  extends React.ComponentProps<typeof AddressSelect> {
  onAddressChange?: (address: Address | null) => void;
}

const CheckoutAddressFormFieldV2 = ({
  onValueChange,
  onAddressChange,
  ...props
}: CheckoutAddressFormFieldV2Props) => {
  const [addressesQueryResult] = useAddressesQuery();

  return (
    <QueryMatcher
      queryResult={addressesQueryResult}
      loadingFallback={<LoadingInput />}
      errorFallback={(props) => <LoadingInputError {...props} />}
    >
      {({ results: addresses }) => (
        <AddressSelect
          {...props}
          onValueChange={(addressId: string) => {
            onValueChange?.(addressId);
            onAddressChange?.(
              addresses.find((a) => a.id === addressId) ?? null
            );
          }}
        >
          <AddressSelect.SelectTrigger
            address={addresses.find((a) => a.id === props.value)}
          />
          <AddressSelect.SelectContent>
            {addresses.map((address) => (
              <AddressSelect.SelectItem key={address.id} address={address} />
            ))}
          </AddressSelect.SelectContent>
        </AddressSelect>
      )}
    </QueryMatcher>
  );
};

export default CheckoutAddressFormFieldV2;
