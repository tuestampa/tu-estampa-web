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
import { useForm } from "react-hook-form";
import RadioGroupAttributeLabel from "@/modules/shared/components/forms/radio-group-attribute-label";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/modules/shared/components/ui/radio-group";
import { FaShippingFast, FaStore } from "react-icons/fa";
import RadioGroupShippingLabel from "@/modules/shared/components/forms/radio-group-shipping-label";
import {
  checkoutFormSchema,
  CheckoutFormSchema,
  defaultCheckoutValues,
} from "../zod-schemas/checkout-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { IoMdCart } from "react-icons/io";
import { useShoppingCartStore } from "@/modules/shopping-cart/stores/shopping-cart-store";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { checkout } from "../api/checkout-api";
import { calculateTotal, formatMoney } from "@/modules/shared/lib";
import { usePaymentMethods } from "@/modules/payment-methods/queries/payment-methods-queries";
import CheckoutPickupQuotation from "../components/forms/checkout-pickup-quotation";
import CheckoutShippingQuotationPicker from "../components/forms/checkout-shipping-quotation-picker";
import CheckoutAddressFormField from "../components/forms/checkout-address-form-field";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/modules/shared/components/ui/tooltip";
import { PlusIcon } from "@radix-ui/react-icons";
import { get } from "lodash";
import { toast } from "@/modules/shared/components/ui/use-toast";
import { AxiosError } from "axios";

const shippingOptions = [
  {
    type: "shipping",
    label: "Quiero que me lo envien",
    icon: <FaShippingFast className="text-3xl" />,
  },
  {
    type: "pickup",
    label: "Retiro en tienda",
    icon: <FaStore className="text-3xl" />,
  },
] as const;

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentMethodsQueryResult] = usePaymentMethods();
  const shoppingCart = useShoppingCartStore((state) => state.shoppingCart);
  const resetShoppingCart = useShoppingCartStore((state) => state.reset);
  const initiated = useShoppingCartStore((state) => state.initiated);
  const updateShippingCost = useShoppingCartStore(
    (state) => state.updateShippingCost
  );
  const finalPrice =
    shoppingCart.product.discountPrice ?? shoppingCart.product.price;

  const form = useForm<CheckoutFormSchema>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: defaultCheckoutValues(),
  });

  const shippingType = form.watch("shipping.type");
  const addressId = form.watch("shipping.addressId");

  const checkoutMutation = useMutation({
    mutationFn: checkout,
    onError: (error) => {
      if (
        error instanceof AxiosError &&
        error.response?.status === 400 &&
        error.response?.data.errors
      ) {
        Object.values(
          error.response.data.errors as Record<string, string[]>
        ).forEach((fieldErrors) =>
          toast({
            title: "Finalizar Compra",
            description: fieldErrors[0],
            className: "bg-red-500 text-white",
          })
        );
      } else {
        toast({
          title: "Finalizar Compra",
          description: "Ha ocurrido un error, inténtalo de nuevo",
          className: "bg-red-500 text-white",
        });
      }
    },
    onSuccess: (data) => {
      if (data.mercadoPagoPreference) {
        window
          .open(
            data.mercadoPagoPreference.initPoint,
            "_blank",
            "noopener,noreferrer"
          )
          ?.focus();

        resetShoppingCart();
        navigate("/mi-cuenta/pedidos");
      }
    },
  });

  const handleSubmit = form.handleSubmit(
    (values) => {
      checkoutMutation.mutate({ shoppingCart, checkout: values });
    },
    (errors) => {
      const shippingCarrierError = get(errors, "shipping.carrier.message");

      if (shippingCarrierError) {
        toast({
          title: "Finalizar compra",
          description: shippingCarrierError,
          className: "bg-red-500 text-white",
        });
      }
    }
  );

  if (!initiated) {
    return (
      <Card className="container flex flex-col items-center justify-center space-y-4 py-10">
        <SectionTitle>Checkout</SectionTitle>
        <p>El carrito está vacío, agrega algún producto</p>
        <Link to="/comprar">
          <Button type="button">
            <IoMdCart className="mr-2 text-xl" /> Agregar productos al carrito
          </Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="container flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-3">
      <Form {...form}>
        <form className="w-full md:w-1/2" onSubmit={handleSubmit}>
          <Card>
            <CardHeader className="py-0 pt-6">
              <SectionTitle variant="black">Datos de contacto</SectionTitle>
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

            <CardHeader className="py-0">
              <SectionTitle variant="black">
                Detalles de facturación
              </SectionTitle>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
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

            {/* SECCIÓN ENTREGA */}
            <CardHeader className="py-0">
              <SectionTitle variant="black">Entrega</SectionTitle>
            </CardHeader>

            <CardContent className="space-y-3">
              <p>¿Como quieres recibir tu pedido?</p>

              <FormField
                control={form.control}
                name="shipping.type"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <RadioGroup
                        onValueChange={(value) => {
                          field.onChange(value);

                          if (value === "pickup") {
                            updateShippingCost(0);
                          }
                        }}
                        defaultValue={field.value}
                        className="grid grid-cols-2"
                      >
                        {shippingOptions.map((option) => (
                          <div key={option.type} className="w-full md:w-auto">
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
              {shippingType === "shipping" && (
                <div className="space-y-3">
                  <div className="flex items-end space-x-2">
                    <CheckoutAddressFormField form={form} />

                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Link
                            to="/mi-cuenta/direcciones/crear-direccion"
                            state={{ redirectTo: location.pathname }}
                          >
                            <Button type="button" variant="outline" size="icon">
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

                  {addressId && (
                    <CheckoutShippingQuotationPicker
                      onSelect={(quotation) => {
                        form.setValue("shipping.carrier", quotation.carrier.id);
                        updateShippingCost(quotation.valueWithFee);
                      }}
                      quotationsParams={{
                        postalCode: form.getValues(
                          "shipping.addressPostalCode"
                        ),
                        provinceId: form.getValues("shipping.addressCityId"),
                        items: [
                          {
                            productId: shoppingCart.product.id,
                            manufacturingDays:
                              shoppingCart.product.manufacturingDays,
                            quantity: shoppingCart.quantity,
                          },
                        ],
                        storeId: shoppingCart.storeId,
                      }}
                    />
                  )}
                </div>
              )}

              {shippingType === "pickup" && (
                <CheckoutPickupQuotation storeId={shoppingCart.storeId} />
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
                                <RadioGroupShippingLabel htmlFor={method.type}>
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
          <div className="grid grid-cols-2 gap-3 pb-3 border-b">
            <div className="space-y-2">
              <p className="font-semibold">{shoppingCart.product.name}</p>
              <p>
                {shoppingCart.quantity} unidades &times;{" "}
                {formatMoney(finalPrice)}
              </p>
              {shoppingCart.product.type === "variable" &&
                shoppingCart.product.variant.attributesCombination.map(
                  (attributeOption) => (
                    <p
                      key={attributeOption.name}
                      className="flex items-center space-x-2"
                    >
                      <span>{attributeOption.attributeName}:</span>
                      <RadioGroupAttributeLabel
                        type={attributeOption.attributeType}
                        option={{
                          ...attributeOption,
                          id: attributeOption.name,
                        }}
                      />
                    </p>
                  )
                )}
              <p>Diseño Elegido</p>
              <img
                src={URL.createObjectURL(shoppingCart.customization.logo)}
                alt=""
                className="max-w-48"
              />
              <p>Técnica: Impresión DGT</p>
              <p>
                Tiempo de fabricación: {shoppingCart.product.manufacturingDays}
                días de fabricación
              </p>
            </div>
            <img
              src={shoppingCart.product.image}
              alt=""
              className="w-full md:w-auto border rounded-md shadow"
            />
          </div>

          <div className="mt-3 pb-3 space-y-3 border-b">
            <div className="flex justify-between">
              <p>Subtotal</p>
              <p>{formatMoney(shoppingCart.quantity * finalPrice)}</p>
            </div>
            <div className="flex justify-between">
              <p>Costo de envío</p>
              <p>{formatMoney(shoppingCart.shippingCost)}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-col md:flex-row justify-between text-xl">
            <p>Total</p>
            <p>
              {formatMoney(
                calculateTotal({
                  quantity: shoppingCart.quantity,
                  price: finalPrice,
                  shippingPrice: shoppingCart.shippingCost,
                })
              )}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Checkout;
