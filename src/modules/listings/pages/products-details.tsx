import { ProductId } from "@/modules/listings/dtos/product-dtos";
import { useOneProductById } from "@/modules/listings/queries/products-queries";
import SectionTitle from "@/modules/my-account/components/ui/section-title";
import ProductPriceTiers from "@/modules/products/components/ui/product-price-tiers";
import ProductDetailsQuestions from "@/modules/products/components/ui/product-details-questions";
import ProductDetailsSkeleton from "@/modules/products/components/ui/product-details-skeleton";
import ProductFavoriteButton from "@/modules/products/components/ui/product-favorite-button";
import ProductImagesCarousel from "@/modules/products/components/ui/product-images-carousel";
import ProductVariantSelect from "@/modules/products/components/ui/product-variant-select";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import QuantityInput from "@/modules/shared/components/forms/quantity-input";
import RadioGroupButtonLabel from "@/modules/shared/components/forms/radio-group-button-label";
import Breadcrumbs from "@/modules/shared/components/ui/breadcrumbs";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Form,
  FormField,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/modules/shared/components/ui/popover";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/modules/shared/components/ui/radio-group";
import { useValidatedParams } from "@/modules/shared/hooks/use-validated-params";
import { apiAsset } from "@/modules/shared/util/url";
import {
  defaultShoppingCartValues,
  ShoppingCartSchema,
  shoppingCartSchema,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { InfoCircledIcon } from "@radix-ui/react-icons";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { IoMdCart } from "react-icons/io";
import { z } from "zod";

export default function ProductsDetails() {
  const { id } = useValidatedParams(z.object({ id: ProductId }));

  const [oneProductQueryResult] = useOneProductById(id);

  const form = useForm<ShoppingCartSchema>({
    resolver: zodResolver(shoppingCartSchema),
    defaultValues: defaultShoppingCartValues(),
  });

  const quantity = form.watch("quantity");
  const selectedVariant = form.watch("product.variant");
  const selectedPrintingTechniqueId = form.watch("printingTechnique");

  useEffect(() => {
    if (
      oneProductQueryResult.status === "success" &&
      !selectedPrintingTechniqueId
    ) {
      const firstTechnique = oneProductQueryResult.data.printingTechniques[0];

      firstTechnique && form.setValue("printingTechnique", firstTechnique.id);
    }
  }, [oneProductQueryResult.status, selectedPrintingTechniqueId]);

  return (
    <QueryMatcher
      queryResult={oneProductQueryResult}
      loadingFallback={<ProductDetailsSkeleton />}
    >
      {(product) => {
        return (
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* IMAGES */}
              <ProductImagesCarousel
                images={product.images.map((image) => apiAsset(image.path))}
              />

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
                        isFavorite={false}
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

                  {/* ATTRIBUTES */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {product.type === "variable" && (
                      <ProductVariantSelect
                        variants={product.variants}
                        attributes={product.attributes}
                        selectedVariant={selectedVariant}
                        className="col-span-2"
                        onVariantChange={(variantIndex, variant) => {
                          form.setValue("product.variant", {
                            index: variantIndex,
                            stock: variant.stock,
                            attributesCombination:
                              variant.attributesCombination.map(
                                (attrOption) => {
                                  const attribute = product.attributes.find(
                                    (attr) =>
                                      attr.id === attrOption.attributeId,
                                  );

                                  if (!attribute) {
                                    throw new Error(
                                      `Attribute with ID ${attrOption.attributeId} not found`,
                                    );
                                  }

                                  return Object.assign(attrOption, {
                                    attributeType: attribute.type,
                                    attributeName: attribute.name,
                                  });
                                },
                              ),
                          });
                        }}
                      />
                    )}
                  </div>

                  {/* TECHNIQUE */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Técnica</p>

                    <FormField
                      control={form.control}
                      name="printingTechnique"
                      render={({ field }) => (
                        <>
                          <RadioGroup
                            value={field.value}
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
                    {(() => {
                      const selectedTechnique = product.printingTechniques.find(
                        (t) => t.id === selectedPrintingTechniqueId,
                      );
                      if (!selectedTechnique) return null;
                      return (
                        <ProductPriceTiers
                          discounts={product.discounts}
                          printingTechnique={selectedTechnique}
                          quantity={quantity}
                          basePrice={product.price}
                        />
                      );
                    })()}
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
                            minQuantity={1}
                            maxQuantity={selectedVariant?.stock}
                            value={field.value}
                            onValueChange={(quantity) => {
                              field.onChange(quantity);

                              // const lowestPriceForQuantity =
                              //   getLowestPriceForQuantity(
                              //     product.prices,
                              //     quantity,
                              //   );
                              // if (!lowestPriceForQuantity) {
                              //   return;
                              // }
                              // form.setValue(
                              //   "product.discountPrice",
                              //   product.price,
                              // );
                              // form.setValue(
                              //   "product.manufacturingDays",
                              //   lowestPriceForQuantity.manufacturingDays,
                              // );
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
                        //   if (quantity < priceWithMinQuantity.quantity) {
                        //     return toast({
                        //       title: "Personalizar mi producto",
                        //       description: `La cantidad mínima es ${priceWithMinQuantity.quantity} unidades.`,
                        //       className: "bg-red-500 text-white",
                        //     });
                        //   }
                        //   handleContinueShopping();
                      }}
                    >
                      <IoMdCart className="mr-2 text-xl" />
                      Personalizar mi producto
                    </Button>

                    {/* <ProductCustomizationModal
                    positions={product.logoPositions}
                    form={form}
                    isOpen={isOpen}
                    onOpenChange={(isOpen) => {
                      if (!isOpen) {
                        close();
                      }
                    }}
                  /> */}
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
}
