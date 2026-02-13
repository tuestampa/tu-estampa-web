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
import { useOneShoppingCartById } from "@/modules/shopping-cart/queries/shopping-cart-queries";
import { Link } from "react-router-dom";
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
import { calculateManufacturingDays, formatMoney } from "@/modules/shared/lib";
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
import { useValidatedParams } from "@/modules/shared/hooks/use-validated-params";
import { z } from "zod";
import { ShoppingCartId } from "@/modules/shopping-cart/value-objects/shopping-cart-id";
import { getMainImage } from "@/modules/listings/utils/product-utils";

const MOCK_STORE = {
  id: "00000000-0000-0000-0000-000000000001",
  logo: "",
  name: "Tienda mock",
  address: {
    lineOne: "Av. Corrientes 1234",
    lineTwo: null,
    city: {
      id: "CABA",
      name: "Ciudad Autonoma de Buenos Aires",
    },
    postalCode: "1043",
  },
};

export default function CheckoutV3() {
  const { shoppingCartId } = useValidatedParams(
    z.object({ shoppingCartId: ShoppingCartId }),
  );
  const { toast } = useToast();
  const [shoppingCartResult] = useOneShoppingCartById(shoppingCartId!);
  const [paymentMethodsQueryResult] = usePaymentMethods();
  const [shippingCost, setShippingCost] = useState(0);

  const form = useForm<CheckoutSchemaV2>({
    resolver: zodResolver(checkoutSchemaV2),
    defaultValues: defaultCheckoutV2Values({ orderNumber: shoppingCartId }),
  });

  const deliveryMethod = form.watch("deliveryMethod");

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

    if (deliveryMethod.type !== "shipping" || !shoppingCartResult.data) {
      return;
    }

    const store = MOCK_STORE;

    getShippingQuotationMutation.mutate({
      from: {
        street: `${store.address.lineOne}${
          store.address.lineTwo ? `, ${store.address.lineTwo}` : ""
        }`,
        city: store.address.city.name,
        state: store.address.city.id,
        postalCode: store.address.postalCode,
        country: "AR",
      },
      to: {
        street: `${address.lineOne}${address.lineTwo ? `, ${address.lineTwo}` : ""}`,
        city: address.city.name,
        state: address.city.id,
        postalCode: address.postalCode,
        country: "AR",
      },
      items: shoppingCartResult.data.items.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    });
  }

  const handleSubmit = form.handleSubmit((values) => {
    console.log("[checkout-v3] payload", {
      shoppingCartId,
      ...values,
    });

    toast({
      title: "Checkout v3 (demo)",
      description: "Se registraron los valores en consola.",
    });
  });

  return (
    <QueryMatcher queryResult={shoppingCartResult}>
      {(shoppingCart) => {
        if (shoppingCart.items.length === 0) {
          return (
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
          );
        }

        const itemsWithPricing = shoppingCart.items.map((item) => {
          const printingTechniqueConfig =
            item.product.printingTechniqueConfigs.find(
              (config) =>
                config.printingTechniqueId === item.printingTechniqueId,
            ) ?? null;

          const techniqueCost = printingTechniqueConfig
            ? printingTechniqueConfig.setupPrice +
              printingTechniqueConfig.unitPrice * item.quantity
            : 0;

          const manufacturingDays = printingTechniqueConfig
            ? calculateManufacturingDays(printingTechniqueConfig, item.quantity)
            : 0;

          return {
            item,
            printingTechniqueConfig,
            techniqueCost,
            manufacturingDays,
            productsCost: item.product.price * item.quantity,
          };
        });

        const productsSubTotal = itemsWithPricing.reduce(
          (acc, itemData) => acc + itemData.productsCost,
          0,
        );
        const techniqueTotal = itemsWithPricing.reduce(
          (acc, itemData) => acc + itemData.techniqueCost,
          0,
        );

        return (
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
                                    "DPD",
                                  );
                                  form.setValue(
                                    "deliveryMethod.service",
                                    "Standard",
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
                                  getShippingQuotationMutation.data
                                    ?.costWithFee,
                                )}
                              </strong>
                            </p>
                          )}
                      </div>
                    )}

                    {deliveryMethod.type === "pickup" && (
                      <CheckoutPickupAddressDialog store={MOCK_STORE} />
                    )}
                  </CardContent>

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
                      <Button size="lg" className="uppercase h-12">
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
                {itemsWithPricing.map(
                  ({ item, printingTechniqueConfig, manufacturingDays }) => {
                    const variant =
                      item.type === "variable" &&
                      item.product.type === "variable"
                        ? (item.product.variants.find(
                            (entry) => entry.id === item.productVariantId,
                          ) ?? null)
                        : null;

                    const image = getMainImage(item.product.images);

                    const printingAreaName =
                      item.product.printingAreas.find(
                        (entry) => entry.id === item.productPrintingAreaId,
                      )?.name ?? "No definida";

                    return (
                      <div
                        className="grid grid-cols-2 gap-3 pb-3 border-b"
                        key={item.id}
                      >
                        <div className="space-y-2">
                          <p className="font-semibold">{item.product.name}</p>
                          <p>
                            {item.quantity} unidades &times;{" "}
                            {formatMoney(item.product.price)}
                          </p>
                          {variant?.attributeOptions.map((attribute) => (
                            <p
                              key={attribute.id}
                              className="flex items-center space-x-2"
                            >
                              <span>{attribute.attributeName}:</span>
                              <RadioGroupAttributeLabel
                                type={attribute.attributeType}
                                option={attribute}
                              />
                            </p>
                          ))}
                          <p>Diseño elegido</p>

                          <img src={item.logoUrl} alt="" className="max-h-56" />

                          <p>
                            Técnica:{" "}
                            {printingTechniqueConfig?.printingTechniqueName ??
                              item.printingTechniqueId}
                          </p>
                          <p>Posición del logo: {printingAreaName}</p>
                          <p>{manufacturingDays} días de fabricación</p>

                          {item.notes && <p>Notas: {item.notes}</p>}
                        </div>
                        <img
                          src={image}
                          alt=""
                          className="h-80 border rounded-md shadow-sm object-contain object-center"
                        />
                      </div>
                    );
                  },
                )}

                <div className="mt-3 pb-3 space-y-3 border-b">
                  <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>{formatMoney(productsSubTotal)}</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Costo de técnica</p>
                    <p>{formatMoney(techniqueTotal)}</p>
                  </div>
                  <div className="flex justify-between">
                    <p>Costo de envío</p>
                    <p>{formatMoney(shippingCost)}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-col md:flex-row justify-between text-xl">
                  <p>Total</p>
                  <p>
                    {formatMoney(
                      productsSubTotal + techniqueTotal + shippingCost,
                    )}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      }}
    </QueryMatcher>
  );
}
