import SectionTitle from "@/modules/my-account/components/ui/section-title";
import { useAddressesQuery } from "@/modules/my-account/queries/address-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import LoadingInput from "@/modules/shared/components/forms/loading-field";
import LoadingInputError from "@/modules/shared/components/forms/loading-field-error";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/modules/shared/components/ui/card";
import { Checkbox } from "@/modules/shared/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Input } from "@/modules/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { PlusIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import { match, P } from "ts-pattern";
import sweater from "@/assets/swater.png";
import logo from "@/assets/logo.png";
import RadioGroupAttributeLabel from "@/modules/shared/components/forms/radio-group-attribute-label";

const Checkout = () => {
  const form = useForm<Record<string, any>>();
  const [addressesQueryResult] = useAddressesQuery();

  return (
    <div className="container grid grid-cols-2 gap-3">
      <Form {...form}>
        <form>
          <Card>
            <CardHeader className="pb-0">
              <SectionTitle>Datos de contacto</SectionTitle>
            </CardHeader>

            <CardContent>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Correo electrónico</FormLabel>
                    <FormControl>
                      <Input placeholder="correo@domain.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center space-x-2 mt-3">
                <Checkbox id="receiveOffers" />
                <label
                  htmlFor="receiveOffers"
                  className="text-xs text-gray-500 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Me gustaria recibir las últimas ofertas y novedades
                </label>
              </div>
            </CardContent>

            <CardHeader className="pb-0">
              <SectionTitle>Detalles de facturación</SectionTitle>
            </CardHeader>

            <CardContent className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dni"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>DNI o CUIL</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                    <FormLabel>Teléfono</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>

            <CardHeader className="pb-0">
              <SectionTitle>Entrega</SectionTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* DIRECCIÓN DE ENVIO */}
              <div className="flex items-end space-x-2">
                <FormField
                  control={form.control}
                  name="shippingAddressId"
                  render={({ field }) => (
                    <FormItem className="flex-grow">
                      <FormLabel>Dirección de envío</FormLabel>
                      <FormControl>
                        <QueryMatcher
                          queryResult={addressesQueryResult}
                          loadingFallback={<LoadingInput />}
                          errorFallback={(props) => (
                            <LoadingInputError {...props} />
                          )}
                        >
                          {({ results: addresses }) => (
                            <Select
                              defaultValue={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
                                {match(
                                  addresses.find((a) => a.id === field.value)
                                )
                                  .with(P.nonNullable, (address) => (
                                    <span>{address.name}</span>
                                  ))
                                  .otherwise(() => (
                                    <SelectValue placeholder="Selecciona la dirección" />
                                  ))}
                              </SelectTrigger>
                              <SelectContent>
                                {addresses.map((address) => (
                                  <SelectItem
                                    key={address.id}
                                    value={address.id}
                                    className="space-y-1"
                                  >
                                    <span className="block font-semibold">
                                      {address.name}
                                    </span>
                                    <span className="block">
                                      {address.lineOne}
                                    </span>
                                    {address.lineTwo && (
                                      <span className="block">
                                        {address.lineTwo}
                                      </span>
                                    )}
                                    <span className="block">
                                      {address.city}, {address.country.name}
                                    </span>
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

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button type="button" variant="outline" size="icon">
                        <PlusIcon className="h-4 w-4" />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Nueva dirección</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>

      <Card>
        <CardHeader>
          <SectionTitle>Tu pedido</SectionTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <p className="font-semibold">Sueter táctico</p>
              <p>100 unidades</p>
              <p className="flex items-center space-x-2">
                <span>Talla:</span>
                <RadioGroupAttributeLabel
                  type="label"
                  option={{ id: "", name: "Grande", value: "G" }}
                />
              </p>
              <p className="flex items-center space-x-2">
                <span>Color primario:</span>
                <RadioGroupAttributeLabel
                  type="color"
                  option={{ id: "", name: "Amarillo", value: "#d5eb34" }}
                />
              </p>
              <p className="flex items-center space-x-2">
                <span>Color secundario:</span>
                <RadioGroupAttributeLabel
                  type="color"
                  option={{ id: "", name: "Verde", value: "#00ff2f" }}
                />
              </p>
              <p>Logo:</p>
              <img src={logo} alt="" />
              <p>Técnica: Impresión DGT</p>
            </div>
            <img src={sweater} alt="" className="border rounded-md shadow" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Checkout;
