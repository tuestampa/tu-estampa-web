import { useForm } from "react-hook-form";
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
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { v4 } from "uuid";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { handleFormError } from "@/modules/shared/util/handle-form-error";
import SectionTitle from "../../components/ui/section-title";
import {
  addressFormSchema,
  AddressFormSchema,
} from "../../zod-schemas/address-schemas";
import { createAddress } from "../../api/address";

const AddressesCreate = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<AddressFormSchema>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      id: v4(),
      name: "",
      lineOne: "",
      lineTwo: null,
      countryId: "",
      city: "",
      postalCode: "",
    },
  });

  const createAddressMutation = useMutation({
    mutationFn: createAddress,
    onSuccess: () => {
      toast({
        title: "Direccion creada",
        description: "Se agregó la direccion correctamente!",
      });
      queryClient.invalidateQueries({ queryKey: ["address"] });

      navigate("/mi-cuenta/direcciones");
    },
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
  });

  function onSubmit(values: AddressFormSchema) {
    createAddressMutation.mutate(values);
  }

  return (
    <>
      <div>
        <SectionTitle>Añadir nueva direccion</SectionTitle>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre de la dirección</FormLabel>
                    <FormControl>
                      <Input
                        type="name"
                        placeholder="Ej: Casa de mi madre..."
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
                    <FormLabel>Código Postal</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="Ingrese el código postal..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lineOne"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Direccion</FormLabel>
                    <FormControl>
                      <Input
                        type="address"
                        placeholder="Ingrese la direccion..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lineTwo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Calle</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ingrese el nombre de la calle..."
                        {...field}
                        value={field.value === null ? "" : field.value}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="countryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pais</FormLabel>
                    <FormControl>
                      <Select
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Seleccione el pais" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="e4d06d1f-6cb7-4f4b-b2b4-94ae0164bc17">
                            Argentina
                          </SelectItem>
                          <SelectItem value="e4d06d1f-6cb7-4f4b-b2b4-94ae0164bc18">
                            Venezuela
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ingrese Ciudad</FormLabel>
                    <FormControl>
                      <Input
                        type="address"
                        placeholder="Ingrese la ciudad..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={createAddressMutation.isPending}>
                Añadir Direccion
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};

export default AddressesCreate;
