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
import { useLocation, useNavigate } from "react-router-dom";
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
import { useCitiesQuery } from "@/modules/locations/queries/cities-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";

const AddressesCreate = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [citiesQueryResult] = useCitiesQuery({
    criteria: {
      sorts: [{ field: "name", direction: "asc" }],
    },
  });

  const redirectTo = location.state?.redirectTo ?? "/mi-cuenta/direcciones";

  const form = useForm<AddressFormSchema>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      id: v4(),
      name: "",
      lineOne: "",
      lineTwo: null,
      cityId: "",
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

      navigate(redirectTo);
    },
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
  });

  function onSubmit(values: AddressFormSchema) {
    createAddressMutation.mutate(values);
  }

  return (
    <div>
      <SectionTitle>Añadir nueva direccion</SectionTitle>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <div className="space-y-3 md:space-y-0 md:grid md:grid-cols-2 gap-3">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de referencia</FormLabel>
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
                  <FormLabel>Departamento</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ingrese el departamento..."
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
              name="cityId"
              render={({ field }) => (
                <FormItem className="col-span-2">
                  <FormLabel>Provincia:</FormLabel>
                  <FormControl>
                    <QueryMatcher
                      queryResult={citiesQueryResult}
                      loadingFallback={<LoadingInput />}
                      errorFallback={(props) => (
                        <LoadingInputError {...props} />
                      )}
                    >
                      {({ results: cities }) => (
                        <Select
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seleccione la cuidad" />
                          </SelectTrigger>

                          <SelectContent>
                            {cities.map((city) => (
                              <SelectItem key={city.id} value={city.id}>
                                {city.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </QueryMatcher>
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
  );
};

export default AddressesCreate;
