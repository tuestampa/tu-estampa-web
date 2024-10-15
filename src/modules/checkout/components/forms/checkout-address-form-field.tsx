import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import AddressSelect from "./address-select";
import { UseFormReturn } from "react-hook-form";
import { CheckoutFormSchema } from "../../zod-schemas/checkout-schemas";
import { useAddressesQuery } from "@/modules/my-account/queries/address-queries";

export interface CheckoutAddressFormFieldProps {
  form: UseFormReturn<CheckoutFormSchema>;
}

const CheckoutAddressFormField = ({ form }: CheckoutAddressFormFieldProps) => {
  const [addressesQueryResult] = useAddressesQuery();

  return (
    <FormField
      control={form.control}
      name="shipping.addressId"
      render={({ field }) => (
        <FormItem className="flex-grow">
          <FormLabel>Enviar a:</FormLabel>
          <FormControl>
            <QueryMatcher
              queryResult={addressesQueryResult}
              loadingFallback={<LoadingInput />}
              errorFallback={(props) => <LoadingInputError {...props} />}
            >
              {({ results: addresses }) => (
                <AddressSelect
                  defaultValue={field.value}
                  onValueChange={(addressId) => {
                    const address = addresses.find((a) => a.id === addressId)!;

                    form.setValue("shipping.addressLineOne", address.lineOne);
                    form.setValue("shipping.addressLineTwo", address.lineTwo);
                    form.setValue("shipping.addressCityId", address.city.id);
                    form.setValue(
                      "shipping.addressPostalCode",
                      address.postalCode
                    );

                    field.onChange(addressId);
                  }}
                >
                  <AddressSelect.SelectTrigger
                    address={addresses.find((a) => a.id === field.value)}
                  />
                  <AddressSelect.SelectContent>
                    {addresses.map((address) => (
                      <AddressSelect.SelectItem
                        key={address.id}
                        address={address}
                      />
                    ))}
                  </AddressSelect.SelectContent>
                </AddressSelect>
              )}
            </QueryMatcher>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default CheckoutAddressFormField;
