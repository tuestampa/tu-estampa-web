import { useToast } from "@/modules/shared/components/ui/use-toast";
import {
  addressFormSchema,
  AddressFormSchema,
} from "../../zod-schemas/address-schemas";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Input } from "@/modules/shared/components/ui/input";
import { Button } from "@/modules/shared/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { createAddress } from "../../api/address-api";

const AddressesForm = () => {
  const { toast } = useToast();

  const form = useForm<AddressFormSchema>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      country: "",
      postalCode: "",
      street: "",
      phoneNumber: "",
      departament: "",
      recipient: "",
    },
  });

  const createAddressMutation = useMutation({
    mutationFn: createAddress,
    onSuccess: () => {
      toast({
        title: "Direccion creada.",
        description: "Se ha creado la direccion  correctamente!",
      });
      form.reset();
    },
  });

  const handleSubmit = form.handleSubmit((data) => {
    createAddressMutation.mutate(data);
  });

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <FormField
            control={form.control}
            name="postalCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pais</FormLabel>
                <FormControl>
                  <Input
                    type="country"
                    placeholder="Ingresa el pais..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="postalCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Codigo Postal</FormLabel>
                <FormControl>
                  <Input
                    type="postalCode"
                    placeholder="Ingrese el Codigo postal..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="street"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Calle</FormLabel>
                <FormControl>
                  <Input
                    type="street"
                    placeholder="Ingresa calle..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Numero</FormLabel>
                <FormControl>
                  <Input
                    type="phoneNumber"
                    placeholder="Ingrese el Numero telefonico..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="departament"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Departamento</FormLabel>
                <FormControl>
                  <Input
                    type="departament"
                    placeholder="Ingrese departamento(opcional)"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="recipient"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Receptor</FormLabel>
                <FormControl>
                  <Input
                    type="recipient"
                    placeholder="Quien Recibe"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="col-span-2 flex justify-end">
            <Button type="submit" isLoading={createAddressMutation.isPending}>
              Guardar
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default AddressesForm;
