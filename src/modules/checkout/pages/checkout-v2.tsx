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
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  checkoutFormSchema,
  CheckoutFormSchema,
  CheckoutSchemaV2,
  checkoutSchemaV2,
  defaultCheckoutValues,
} from "@/modules/checkout/zod-schemas/checkout-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoMdCart } from "react-icons/io";
import CheckoutAddressFormField from "@/modules/checkout/components/forms/checkout-address-form-field";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { PlusIcon } from "@radix-ui/react-icons";
import CheckoutShippingQuotationPicker from "@/modules/checkout/components/forms/checkout-shipping-quotation-picker";
import CheckoutPickupQuotation from "@/modules/checkout/components/forms/checkout-pickup-quotation";
import { usePaymentMethods } from "@/modules/payment-methods/queries/payment-methods-queries";
import { FaStore } from "react-icons/fa6";
import { FaShippingFast } from "react-icons/fa";
import { calculateTotal, formatMoney } from "@/modules/shared/lib";
import RadioGroupAttributeLabel from "@/modules/shared/components/forms/radio-group-attribute-label";
import { useState } from "react";
import CheckoutPickupAddressDialog from "@/modules/checkout/components/forms/checkout-pickup-address-dialog";
import { useShippingQuotationsV2Query } from "@/modules/shipping/queries/shipping-queries";
import { shippingOptions } from "@/modules/shipping/data";
import { GetShippingQuotationsSchema } from "@/modules/shipping/zod-schemas/shipping-zod-schemas";
import { useMutation } from "@tanstack/react-query";
import { getShippingQuotationsV2 } from "@/modules/shipping/api/shipping-api";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import CheckoutAddressFormFieldV2 from "@/modules/checkout/components/forms/checkout-address-form-field-v2";

function ShippingCostResolver({
  from,
  to,
  items,
}: GetShippingQuotationsSchema) {
  const [shippingQuotationsResult] = useShippingQuotationsV2Query({
    from,
    to,
    items,
  });
}

export default function Checkout() {
  const { orderNumber } = useParams();
  const { toast } = useToast();
  const [shoppingCartResult] = useOneShoppingCart(orderNumber!);
  const [paymentMethodsQueryResult] = usePaymentMethods();
  const [shippingCost, setShippingCost] = useState(0);

  const form = useForm<CheckoutSchemaV2>({
    resolver: zodResolver(checkoutSchemaV2),
  });

  const deliveryMethod = form.watch("deliveryMethod");

  const getShippingQuotationsMutation = useMutation({
    mutationFn: getShippingQuotationsV2,
    onSuccess: (data) => {
      const shippingQuotation = data.at(0);

      if (!shippingQuotation) {
        toast({
          title: "Sin opciones de envío",
          description:
            "No se encontraron opciones de envío para la ubicación seleccionada",
        });
        return;
      }

      setShippingCost(shippingQuotation.cost);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleSubmit = form.handleSubmit((values) => {
    console.log(values);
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
                            <Input {...field} />
                          </FormControl>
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
                          {/* <CheckoutAddressFormField form={form} /> */}
                          <FormField
                            control={form.control}
                            name="deliveryMethod.address"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <CheckoutAddressFormFieldV2
                                    defaultValue={field.value}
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

                        {deliveryMethod.addressId && (
                          <ShippingCostResolver />
                          // <CheckoutShippingQuotationPicker
                          //   onSelect={(quotation) => {
                          //     form.setValue(
                          //       "shipping.carrier",
                          //       quotation.carrier.id
                          //     );
                          //     // updateShippingCost(quotation.valueWithFee);
                          //   }}
                          //   quotationsParams={{
                          //     postalCode: form.getValues(
                          //       "shipping.addressPostalCode"
                          //     ),
                          //     provinceId: form.getValues(
                          //       "shipping.addressCityId"
                          //     ),
                          //     items: [
                          //       {
                          //         productId: shoppingCart.product.id,
                          //         manufacturingDays:
                          //           shoppingCart.product.manufacturingDays,
                          //         quantity: shoppingCart.quantity,
                          //       },
                          //     ],
                          //     storeId: shoppingCart.storeId,
                          //   }}
                          // />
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
                          name="payment.type"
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
                        //   isLoading={checkoutMutation.isPending}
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
                      <p>Técnica: Impresión DGT</p>
                      <p>
                        Tiempo de fabricación: {item.manufacturingDays} días de
                        fabricación
                      </p>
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
