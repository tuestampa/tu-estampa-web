import { Link, useParams } from "react-router-dom";
import { getProductDetailsQuery } from "../queries/product-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import ProductFavoriteButton from "../components/ui/product-favorite-button";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/modules/shared/components/ui/radio-group";
import RadioGroupButtonLabel from "@/modules/shared/components/forms/radio-group-button-label";
import RadioGroupAttributeLabel from "@/modules/shared/components/forms/radio-group-attribute-label";
import ProductImagesCarousel from "../components/ui/product-images-carousel";
import ProductDetailsPrice from "../components/ui/product-details-price";
import SectionTitle from "@/modules/my-account/components/ui/section-title";
import QuantityInput from "@/modules/shared/components/forms/quantity-input";
import ProductDetailsQuestions from "../components/ui/product-details-questions";
import ProductCustomizationModal from "../components/ui/product-customization-modal";
import {
  Form,
  FormField,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { useForm } from "react-hook-form";
import {
  defaultShoppingCartValues,
  shoppingCartSchema,
  ShoppingCartSchema,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/modules/shared/components/ui/button";
import { IoMdCart } from "react-icons/io";
import { toast } from "@/modules/shared/components/ui/use-toast";
import {
  getLowestPriceForQuantity,
  getProductMinQuantity,
  slugify,
  sortPriceListByQuantity,
} from "@/modules/shared/lib";
import { useDisclosure } from "@/modules/shared/hooks/use-disclosure";
import { has } from "lodash";
import { match, P } from "ts-pattern";
import { storeVisitedProduct } from "@/modules/products/util/visited-products-storage";
import NotFound from "@/modules/shared/pages/not-found";
import ProductDetailsSkeleton from "@/modules/products/components/ui/product-details-skeleton";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/modules/shared/components/ui/popover";
import { InfoCircledIcon } from "@radix-ui/react-icons";
import Breadcrumbs from "@/modules/shared/components/ui/breadcrumbs";
import { useAuth } from "@/modules/auth/context/auth-context";

const ProductDetailsSectionTitle = ({ title }: { title: string }) => (
  <p className="text-sm font-semibold">{title}</p>
);

const ProductDetails = () => {
  let { id } = useParams();

  const { isOpen, close, open } = useDisclosure();
  const { isAuthenticated } = useAuth();

  const form = useForm<ShoppingCartSchema>({
    resolver: zodResolver(shoppingCartSchema),
    defaultValues: defaultShoppingCartValues(),
  });

  const quantity = form.watch("quantity");

  const productDetailsQueryResult = getProductDetailsQuery(id!, {
    onSuccess: (data) => {
      if (!data) return;

      storeVisitedProduct(data);

      const minQuantity = getProductMinQuantity(data.prices);
      form.setValue("storeId", data.store.id);
      form.setValue("quantity", minQuantity);

      const lowestPriceForQuantity = getLowestPriceForQuantity(
        data.prices,
        minQuantity
      );

      const discountPrice = lowestPriceForQuantity?.price ?? null;
      const manufacturingDays = lowestPriceForQuantity?.manufacturingDays ?? 0;

      if (data.type === "simple") {
        form.setValue("product", {
          id: data.id,
          name: data.name,
          image: data.images[0],
          price: data.basePrice.price,
          discountPrice,
          manufacturingDays,
          type: "simple",
          stock: data.stock,
        });
      } else {
        form.setValue("product", {
          id: data.id,
          name: data.name,
          image: data.images[0],
          price: data.basePrice.price,
          discountPrice,
          manufacturingDays,
          type: "variable",
          options: new Map(),
          variant: {} as unknown as any,
        });
      }
    },
  });

  const handleContinueShopping = async () => {
    const isValid = await form.trigger([
      "product",
      "printingTechnique",
      "quantity",
    ]);

    if (!isAuthenticated) {
      toast({
        title: "Personalizar mi producto",
        description: "Debes iniciar sesión para continuar",
      });
      return;
    }

    if (isValid) {
      const stock = match(form.getValues("product"))
        .returnType<number>()
        .with({ type: "simple", stock: P.select() }, (stock) => stock)
        .with(
          { type: "variable", variant: { stock: P.select() } },
          (stock) => stock
        )
        .exhaustive();

      const quantity = form.getValues("quantity");

      if (quantity > stock) {
        toast({
          title: "Personalizar mi producto",
          description: `Solo hay ${stock} unidades en stock, selecciona una cantidad menor.`,
          className: "bg-red-500 text-white",
        });
      } else {
        open();
      }
    } else if (
      has(
        form.formState.errors,
        "product.variant.attributesCombination.message"
      )
    ) {
      toast({
        title: "Personalizar mi producto",
        description:
          "Selecciona los atributos (talla, color, etc) del producto.",
        className: "bg-red-500 text-white",
      });
    }
  };

  return (
    <QueryMatcher
      queryResult={productDetailsQueryResult}
      loadingFallback={<ProductDetailsSkeleton />}
    >
      {(product) => {
        if (product === null) {
          return <NotFound />;
        }

        const priceWithMinQuantity = sortPriceListByQuantity(
          product.prices,
          "asc"
        )[0];
        const minQuantity = priceWithMinQuantity.quantity;

        return (
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* IMAGES */}
              <ProductImagesCarousel images={product.images} />

              {/* INFORMATION */}
              <Form {...form}>
                <div className="space-y-5">
                  {/* NAME */}
                  <div>
                    <div className="flex items-start justify-between space-x-3">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl text-primary font-semibold">
                        {product.name}
                      </h2>

                      <ProductFavoriteButton
                        productId={product.id}
                        isFavorite={product.isFavorite}
                      />
                    </div>

                    <Breadcrumbs
                      breadcrumbs={[
                        { label: "Inicio", href: "/" },
                        { label: "Comprar", href: "/comprar" },
                        { label: product.name },
                      ]}
                      className="py-0"
                    />
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-sm sm:text-base">{product.description}</p>

                  {/* TIENDA */}
                  <div className="flex items-center">
                    <img
                      src={product.store.logo}
                      alt=""
                      className="w-10 h-10"
                    />
                    <Link
                      to={`/tiendas/${slugify(product.store.name)}/${
                        product.store.id
                      }`}
                      className="text-sm ml-2 text-blue-500"
                    >
                      {product.store.name}
                    </Link>
                  </div>

                  {/* ATTRIBUTES */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.type === "variable" &&
                      product.attributes.map((attribute) => (
                        <div key={attribute.id} className="space-y-2">
                          <ProductDetailsSectionTitle title={attribute.name} />

                          <RadioGroup
                            defaultValue=""
                            className="flex"
                            onValueChange={(optionId) => {
                              const option = attribute.options.find(
                                (option) => option.id === optionId
                              )!;

                              const options = form.getValues("product.options");

                              options.set(option.attributeId, option);

                              form.setValue("product.options", options);

                              if (options.size !== product.attributes.length) {
                                return;
                              }

                              const optionsArray = [...options.values()];

                              const variantIndex = product.variants.findIndex(
                                (variant) =>
                                  optionsArray.every((optionName) =>
                                    variant.attributesCombination.some(
                                      (attributeOption) =>
                                        attributeOption.id === optionName.id
                                    )
                                  )
                              );

                              if (variantIndex < 0) {
                                toast({
                                  title: "Variación de producto",
                                  description:
                                    "Variación no valida, escoge una distinta.",
                                  className: "bg-red-500 text-white",
                                  duration: 500,
                                });
                                return;
                              }

                              const variant = product.variants[variantIndex];

                              form.setValue("product.variant", {
                                index: variantIndex,
                                stock: variant.stock,
                                attributesCombination:
                                  variant.attributesCombination.map(
                                    (attrOption) =>
                                      options.get(attrOption.attributeId)!
                                  ),
                              });
                            }}
                          >
                            {attribute.options.map((option) => {
                              return (
                                <div
                                  key={option.id}
                                  className="flex items-center"
                                >
                                  <RadioGroupItem
                                    value={option.id}
                                    id={option.id}
                                    className="peer sr-only"
                                  />
                                  <RadioGroupAttributeLabel
                                    htmlFor={option.id}
                                    type={attribute.type}
                                    option={option}
                                  />
                                </div>
                              );
                            })}
                          </RadioGroup>
                        </div>
                      ))}
                  </div>

                  {/* TECHNIQUE */}
                  <div className="space-y-2">
                    <ProductDetailsSectionTitle title="Técnica" />
                    <FormField
                      control={form.control}
                      name="printingTechnique"
                      render={({ field }) => (
                        <>
                          <RadioGroup
                            defaultValue={field.value}
                            onValueChange={field.onChange}
                            className="grid grid-cols-2 gap-3"
                          >
                            {product.printingTechniques.map((item) => (
                              <div key={item.id} className="flex items-center">
                                <RadioGroupItem
                                  value={item.id}
                                  id={item.id}
                                  className="peer sr-only"
                                />
                                <RadioGroupButtonLabel
                                  htmlFor={item.id}
                                  className="space-x-2"
                                >
                                  <span>{item.name}</span>
                                  {item.description && (
                                    <Popover>
                                      <PopoverTrigger>
                                        <InfoCircledIcon className="size-4" />
                                      </PopoverTrigger>
                                      <PopoverContent>
                                        <p>{item.description}</p>
                                      </PopoverContent>
                                    </Popover>
                                  )}
                                </RadioGroupButtonLabel>
                              </div>
                            ))}
                          </RadioGroup>
                          <FormMessage />
                        </>
                      )}
                    />
                  </div>

                  {/* PRICE */}
                  <div className="space-y-2">
                    <ProductDetailsPrice
                      product={product}
                      quantity={quantity}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between space-y-3 sm:space-y-0 sm:space-x-3">
                    {/* QUANTITY */}
                    <div className="flex flex-col md:flex-row items-center">
                      <SectionTitle className="mb-2 md:mb-0 md:mr-3">
                        Unidades
                      </SectionTitle>

                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <QuantityInput
                            className="w-full md:w-32"
                            minQuantity={minQuantity}
                            value={field.value}
                            onValueChange={(quantity) => {
                              field.onChange(quantity);

                              const lowestPriceForQuantity =
                                getLowestPriceForQuantity(
                                  product.prices,
                                  quantity
                                );

                              if (!lowestPriceForQuantity) {
                                return;
                              }

                              form.setValue(
                                "product.discountPrice",
                                lowestPriceForQuantity.price
                              );

                              form.setValue(
                                "product.manufacturingDays",
                                lowestPriceForQuantity.manufacturingDays
                              );
                            }}
                          />
                        )}
                      />
                    </div>

                    <Button
                      type="button"
                      size="lg"
                      className="uppercase h-12"
                      onClick={() => {
                        if (quantity < priceWithMinQuantity.quantity) {
                          return toast({
                            title: "Personalizar mi producto",
                            description: `La cantidad mínima es ${priceWithMinQuantity.quantity} unidades.`,
                            className: "bg-red-500 text-white",
                          });
                        }

                        handleContinueShopping();
                      }}
                    >
                      <IoMdCart className="mr-2 text-xl" />
                      Personalizar mi producto
                    </Button>

                    <ProductCustomizationModal
                      positions={product.logoPositions}
                      form={form}
                      isOpen={isOpen}
                      onOpenChange={(isOpen) => {
                        if (!isOpen) {
                          close();
                        }
                      }}
                    />
                  </div>
                </div>
              </Form>
            </div>

            <div className="mt-8">
              <ProductDetailsQuestions productId={product.id} />
            </div>
          </div>
        );
      }}
    </QueryMatcher>
  );
};

export default ProductDetails;
