import SectionTitle from "@/modules/my-account/components/ui/section-title";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Input } from "@/modules/shared/components/ui/input";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/modules/shared/components/ui/radio-group";
import RadioGroupShippingLabel from "@/modules/shared/components/forms/radio-group-shipping-label";
import { useOneShoppingCart } from "@/modules/shopping-cart/queries/shopping-cart-queries";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  CheckoutSchemaV2,
  checkoutSchemaV2,
  defaultCheckoutV2Values,
} from "@/modules/checkout/zod-schemas/checkout-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoMdCart } from "react-icons/io";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { PlusIcon } from "@radix-ui/react-icons";
import { usePaymentMethods } from "@/modules/payment-methods/queries/payment-methods-queries";
import { formatMoney } from "@/modules/shared/lib";
import RadioGroupAttributeLabel from "@/modules/shared/components/forms/radio-group-attribute-label";
import { useState } from "react";
import CheckoutPickupAddressDialog from "@/modules/checkout/components/forms/checkout-pickup-address-dialog";
import { shippingOptions } from "@/modules/shipping/data";
import { GetShippingQuotationsSchema } from "@/modules/shipping/zod-schemas/shipping-zod-schemas";
import { useMutation } from "@tanstack/react-query";
import { getShippingQuotationsV2 } from "@/modules/shipping/api/shipping-api";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import CheckoutAddressFormFieldV2 from "@/modules/checkout/components/forms/checkout-address-form-field-v2";
import { Address } from "@/modules/my-account/dtos/address";
import CircularSpinner from "@/modules/shared/components/ui/circular-spinner";
import { checkoutV2 } from "@/modules/checkout/api/checkout-api";
import { isAxiosError } from "axios";
import { isArray } from "lodash";

export default function Checkout() {
  const { orderNumber } = useParams();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [shoppingCartResult] = useOneShoppingCart(orderNumber!);
  const [paymentMethodsQueryResult] = usePaymentMethods();
  const [shippingCost, setShippingCost] = useState(0);

  const form = useForm<CheckoutSchemaV2>({
    resolver: zodResolver(checkoutSchemaV2),
    defaultValues: defaultCheckoutV2Values({ orderNumber: orderNumber! }),
  });

  const deliveryMethod = form.watch("deliveryMethod");

  const checkoutMutation = useMutation({
    mutationFn: checkoutV2,
    onSuccess: (response) => {
      if (response.mercadoPagoPreference) {
        window
          .open(
            response.mercadoPagoPreference.initPoint,
            "_blank",
            "noopener,noreferrer"
          )
          ?.focus();
      }

      navigate("/mi-cuenta/pedidos");
    },
    onError: (error) => {
      if (!isAxiosError(error) || !error.response) {
        toast({
          variant: "destructive",
          title: "Error en el checkout",
          description:
            "Ocurrió un error al procesar el checkout. Intenta de nuevo más tarde.",
        });
        return;
      }

      if (error.response.status === 404) {
        toast({
          variant: "destructive",
          title: "Error en el checkout",
          description: "El carrito de compras no existe o ha expirado.",
        });
        return;
      }

      if (error.response.status === 400) {
        for (const errors of Object.values(error.response.data.errors)) {
          if (!isArray(errors) || errors.length === 0) continue;

          toast({
            variant: "destructive",
            title: "Error en el checkout",
            description: errors[0],
          });
        }
        return;
      }

      toast({
        variant: "destructive",
        title: "Error en el checkout",
        description:
          "Ocurrió un error al procesar el checkout. Intenta de nuevo más tarde.",
      });
    },
  });

  const getShippingQuotationMutation = useMutation({
    mutationFn: (dto: GetShippingQuotationsSchema) =>
      getShippingQuotationsV2(dto).then((data) => data.at(0) ?? null),
    onSuccess: (shippingQuotation) => {
      if (!shippingQuotation) {
        toast({
          title: "Sin opciones de envío",
          description:
            "No se encontraron opciones de envío para la ubicación seleccionada",
        });
        return;
      }

      setShippingCost(shippingQuotation.costWithFee);
    },
    onError: (error) => {
      console.error("[getShippingQuotationMutation]", error);
    },
  });

  function handleAddressChange(address: Address | null) {
    if (!address) {
      form.setValue("deliveryMethod.address", {
        id: "",
        lineOne: "",
        lineTwo: "",
        city: "",
        countryId: "",
        postalCode: "",
      });
      return;
    }

    const customerAddress = {
      id: address.id,
      lineOne: address.lineOne,
      lineTwo: address.lineTwo,
      city: address.city.id,
      postalCode: address.postalCode,
      countryId: "AR",
    };
    form.setValue("deliveryMethod.address", customerAddress);
    form.setValue("billingInfo.city", address.city.id);

    if (deliveryMethod.type === "shipping" && shoppingCartResult.data) {
      getShippingQuotationMutation.mutate({
        from: {
          street: `${shoppingCartResult.data.store.address.lineOne}${
            shoppingCartResult.data.store.address.lineTwo
              ? `, ${shoppingCartResult.data.store.address.lineTwo}`
              : ""
          }`,
          city: shoppingCartResult.data.store.address.city.name,
          state: shoppingCartResult.data.store.address.city.id,
          postalCode: shoppingCartResult.data.store.address.postalCode,
          country: "AR",
        },
        to: {
          street: `${address.lineOne}${
            address.lineTwo ? `, ${address.lineTwo}` : ""
          }`,
          city: address.city.name,
          state: address.city.id,
          postalCode: address.postalCode,
          country: "AR",
        },
        items: shoppingCartResult.data.items.map((item) => ({
          id: item.productId,
          quantity: item.quantity,
        })),
      });
    }
  }

  const handleSubmit = form.handleSubmit((values) => {
    checkoutMutation.mutate(values);
  });

  return (
    <QueryMatcher queryResult={shoppingCartResult}>
      {(shoppingCart) =>
        shoppingCart === null ? (
          <Card className="container flex flex-col items-center justify-center space-y-4 py-10">
            <SectionTitle>Checkout</SectionTitle>
            <p>El carrito está vacío, agrega algún producto</p>
            <Link to="/comprar">
              <Button type="button">
                <IoMdCart className="mr-2 text-xl" />
                Agregar productos al carrito
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="container flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-3">
            <Form {...form}>
              <form className="w-full md:w-1/2" onSubmit={handleSubmit}>
                <Card>
                  <CardHeader className="py-0 pt-6">
                    <SectionTitle variant="black">
                      Datos de contacto
                    </SectionTitle>
                  </CardHeader>

                  <CardContent>
                    <FormField
                      control={form.control}
                      name="billingInfo.email"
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

                  <CardHeader className="py-0">
                    <SectionTitle variant="black">
                      Detalles de facturación
                    </SectionTitle>
                  </CardHeader>

                  <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="billingInfo.firstName"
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
                      name="billingInfo.lastName"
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
                      name="billingInfo.dni"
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
                      name="billingInfo.phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormDescription>
                            Sin prefijo del pais y solo numeros
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>

                  {/* SECCIÓN ENTREGA */}
                  <CardHeader className="py-0">
                    <SectionTitle variant="black">Entrega</SectionTitle>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <p>¿Como quieres recibir tu pedido?</p>

                    <FormField
                      control={form.control}
                      name="deliveryMethod.type"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup
                              onValueChange={(value) => {
                                field.onChange(value);

                                if (value === "pickup") {
                                  setShippingCost(0);
                                } else if (value === "shipping") {
                                  form.setValue(
                                    "deliveryMethod.carrier",
                                    "DPD"
                                  );
                                  form.setValue(
                                    "deliveryMethod.service",
                                    "Standard"
                                  );
                                }
                              }}
                              defaultValue={field.value}
                              className="grid grid-cols-2"
                            >
                              {shippingOptions.map((option) => (
                                <div
                                  key={option.type}
                                  className="w-full md:w-auto"
                                >
                                  <RadioGroupItem
                                    value={option.type}
                                    id={option.type}
                                    className="peer sr-only"
                                  />
                                  <RadioGroupShippingLabel
                                    htmlFor={option.type}
                                    className="h-full"
                                  >
                                    {option.icon}
                                    <span className="whitespace-normal text-center">
                                      {option.label}
                                    </span>
                                  </RadioGroupShippingLabel>
                                </div>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* DIRECCIÓN DE ENVIO */}
                    {deliveryMethod.type === "shipping" && (
                      <div className="space-y-3">
                        <div className="flex items-end space-x-2">
                          <FormField
                            control={form.control}
                            name="deliveryMethod.address.id"
                            render={({ field }) => (
                              <FormItem className="w-full">
                                <FormControl>
                                  <CheckoutAddressFormFieldV2
                                    defaultValue={field.value}
                                    onValueChange={field.onChange}
                                    onAddressChange={handleAddressChange}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Link
                                  to="/mi-cuenta/direcciones/crear-direccion"
                                  state={{ redirectTo: location.pathname }}
                                >
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                  >
                                    <PlusIcon className="h-4 w-4" />
                                  </Button>
                                </Link>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Nueva dirección</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        </div>

                        {getShippingQuotationMutation.isPending && (
                          <p className="flex items-center gap-2 text-[0.8rem] text-muted-foreground">
                            Calculando costo de envio
                            <CircularSpinner className="size-5" />
                          </p>
                        )}
                        {!getShippingQuotationMutation.isPending &&
                          getShippingQuotationMutation.data && (
                            <p className="flex items-center gap-2 text-[0.8rem] text-muted-foreground">
                              El costo de envio es
                              <strong className="font-semibold">
                                {formatMoney(
                                  getShippingQuotationMutation.data?.costWithFee
                                )}
                              </strong>
                            </p>
                          )}
                        {!getShippingQuotationMutation.isPending &&
                          getShippingQuotationMutation.error && (
                            <p className="flex items-center gap-2 text-[0.8rem] text-destructive">
                              {/* @ts-expect-error */}
                              {getShippingQuotationMutation.error.response?.data
                                ?.error ??
                                "Ha ocurrido un error intente más tarde"}
                            </p>
                          )}
                      </div>
                    )}

                    {deliveryMethod.type === "pickup" && (
                      <CheckoutPickupAddressDialog store={shoppingCart.store} />
                    )}
                  </CardContent>

                  {/* SECCIÓN MÉTODO DE PAGO */}
                  <CardHeader className="py-0">
                    <SectionTitle variant="black">Medio de pago</SectionTitle>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <QueryMatcher queryResult={paymentMethodsQueryResult}>
                      {(data) => (
                        <FormField
                          control={form.control}
                          name="paymentMethod"
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                  className="flex space-x-2"
                                >
                                  {data.results.map((method) => (
                                    <div key={method.type}>
                                      <RadioGroupItem
                                        value={method.type}
                                        id={method.type}
                                        className="peer sr-only"
                                      />
                                      <RadioGroupShippingLabel
                                        htmlFor={method.type}
                                      >
                                        <img
                                          src={method.image}
                                          alt={method.name}
                                          className="w-14 rounded-md"
                                        />
                                        <span>{method.name}</span>
                                      </RadioGroupShippingLabel>
                                    </div>
                                  ))}
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                    </QueryMatcher>

                    <div className="flex justify-end">
                      <Button
                        size="lg"
                        className="uppercase h-12"
                        isLoading={checkoutMutation.isPending}
                      >
                        <IoMdCart className="mr-2 text-xl" />
                        Finalizar compra
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </form>
            </Form>

            <Card className="w-full md:w-1/2">
              <CardHeader>
                <SectionTitle variant="black">Tu pedido</SectionTitle>
              </CardHeader>
              <CardContent>
                {shoppingCart.items.map((item) => (
                  <div
                    className="grid grid-cols-2 gap-3 pb-3 border-b"
                    key={item.itemNumber}
                  >
                    <div className="space-y-2">
                      <p className="font-semibold">{item.productName}</p>
                      <p>
                        {item.quantity} unidades &times;{" "}
                        {formatMoney(item.productPrice)}
                      </p>
                      {item.variantAttributes.map((variant) => (
                        <p
                          key={variant.attributeId}
                          className="flex items-center space-x-2"
                        >
                          <span>{variant.attributeName}:</span>
                          <RadioGroupAttributeLabel
                            type={variant.attributeType}
                            option={{
                              id: variant.attributeId,
                              value: variant.optionValue,
                              name: variant.optionName,
                              attributeId: variant.attributeId,
                              attributeName: variant.attributeName,
                              attributeType: variant.attributeType,
                            }}
                          />
                        </p>
                      ))}
                      <p>Diseño Elegido</p>

                      <img src={item.logo} alt="" className="max-w-48" />

                      <p>Técnica: {item.printingTechnique.name}</p>
                      <p>Posición del logo: {item.logoPosition.name}</p>

                      <p>{item.manufacturingDays} días de fabricación</p>

                      {item.notes && <p>Notas: {item.notes}</p>}
                    </div>
                    <img
                      src={item.productImage}
                      alt=""
                      className="w-full h-full border rounded-md shadow-sm object-contain object-center"
                    />
                  </div>
                ))}

                <div className="mt-3 pb-3 space-y-3 border-b">
                  <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>{formatMoney(shoppingCart.subTotal)}</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Costo de envío</p>
                    <p>{formatMoney(shippingCost)}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-col md:flex-row justify-between text-xl">
                  <p>Total</p>
                  <p>{formatMoney(shoppingCart.total + shippingCost)}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )
      }
    </QueryMatcher>
  );
}
