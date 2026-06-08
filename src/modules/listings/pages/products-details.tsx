import { ProductId } from "../value-objects/product-id";
import { useOneProductById } from "@/modules/listings/queries/products-queries";
import SectionTitle from "@/modules/my-account/components/ui/section-title";
import PrintingTechniqueSelector from "@/modules/products/components/forms/printing-technique-selector";
import ProductPriceTiers from "@/modules/products/components/ui/product-price-tiers";
import ProductDetailsQuestions from "@/modules/products/components/ui/product-details-questions";
import ProductDetailsSkeleton from "@/modules/products/components/ui/product-details-skeleton";
import ProductFavoriteButton from "@/modules/products/components/ui/product-favorite-button";
import ProductImagesCarousel from "@/modules/products/components/ui/product-images-carousel";
import ProductVariantSelect from "@/modules/products/components/ui/product-variant-select-v2";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import QuantityInput from "@/modules/shared/components/forms/quantity-input";
import Breadcrumbs from "@/modules/shared/components/ui/breadcrumbs";
import { Button } from "@/modules/shared/components/ui/button";
import { Form, FormField } from "@/modules/shared/components/ui/form";
import { useValidatedParams } from "@/modules/shared/hooks/use-validated-params";
import { apiAsset } from "@/modules/shared/util/url";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { IoMdCart } from "react-icons/io";
import { z } from "zod";
import {
  partialShoppingCartItemSchema,
  PartialShoppingCartItemSchema,
  defaultPartialShoppingCartItemValues,
} from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas-v2";
import { match } from "ts-pattern";
import ProductCustomizationModalV2 from "@/modules/products/components/ui/product-customization-modal-v2";
import {
  getEffectiveMinQuantity,
  getMaxDiscountPrice,
} from "@/modules/listings/utils/product-utils";
import { trackPixelEvent } from "@/modules/shared/lib/meta-pixel";

export default function ProductsDetails() {
  const { id } = useValidatedParams(z.object({ id: ProductId }));

  const [oneProductQueryResult] = useOneProductById(id);

  const form = useForm<PartialShoppingCartItemSchema>({
    resolver: zodResolver(partialShoppingCartItemSchema),
    defaultValues: defaultPartialShoppingCartItemValues(),
    mode: "onChange",
  });

  const [isCustomizationOpen, setIsCustomizationOpen] = useState(false);

  const quantity = form.watch("quantity");
  const selectedVariantId = form.watch("productVariantId");
  const selectedPrintingTechniqueId = form.watch("printingTechniqueId");

  const filteredPrintingTechniqueConfigs = useMemo(() => {
    if (oneProductQueryResult.status !== "success") {
      return [];
    }

    const product = oneProductQueryResult.data;

    return product.printingTechniqueConfigs.filter((technique) =>
      product.printingAreas.some((area) =>
        area.printingTechniqueIds.some(
          (id) => id === technique.printingTechniqueId,
        ),
      ),
    );
  }, [oneProductQueryResult.status]);

  const filteredPrintingTechniques = filteredPrintingTechniqueConfigs.map(
    (config) => ({
      id: config.printingTechniqueId,
      name: config.printingTechniqueName,
      description: config.printingTechniqueDescription,
      minUnitsForPrinting: config.minUnitsForPrinting,
    }),
  );

  useEffect(() => {
    if (filteredPrintingTechniqueConfigs.length > 0) {
      const firstTechnique = filteredPrintingTechniqueConfigs[0];

      firstTechnique &&
        form.setValue(
          "printingTechniqueId",
          firstTechnique.printingTechniqueId,
          { shouldValidate: true },
        );
    }
  }, [filteredPrintingTechniqueConfigs, form]);

  useEffect(() => {
    if (oneProductQueryResult.status === "success") {
      const product = oneProductQueryResult.data;
      form.setValue("type", product.type, { shouldValidate: true });
      form.setValue("productId", product.id, { shouldValidate: true });

      trackPixelEvent("ViewContent", {
        content_ids: [product.id],
        content_name: product.name,
        content_type: "product",
        currency: "ARS",
        value: product.price,
      });

      const minQuantity = getEffectiveMinQuantity(
        product.enforceMinQuantityFromDiscount,
        product.discounts,
      );
      const currentQuantity = form.getValues("quantity");
      if (currentQuantity < minQuantity) {
        form.setValue("quantity", minQuantity, { shouldValidate: true });
      }
    }
  }, [oneProductQueryResult.status, form]);

  return (
    <QueryMatcher
      queryResult={oneProductQueryResult}
      loadingFallback={<ProductDetailsSkeleton />}
    >
      {(product) => {
        const selectedVariant = match(product)
          .with({ type: "variable" }, (product) => {
            const selected =
              product.variants.find(
                (variant) => variant.id === selectedVariantId,
              ) || null;

            return selected;
          })
          .with({ type: "simple" }, () => null)
          .exhaustive();

        const selectedTechnique = product.printingTechniqueConfigs.find(
          (t) => t.printingTechniqueId === selectedPrintingTechniqueId,
        );

        const filteredPrintingAreas = product.printingAreas.filter((area) =>
          area.printingTechniqueIds.some(
            (id) => id === selectedPrintingTechniqueId,
          ),
        );

        const effectiveMinQuantity = getEffectiveMinQuantity(
          product.enforceMinQuantityFromDiscount,
          product.discounts,
        );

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
                        // TODO: Load this field from backend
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
                      <FormField
                        control={form.control}
                        name="productVariantId"
                        render={({ field }) => (
                          <ProductVariantSelect
                            variants={product.variants}
                            selectedVariantId={field.value ?? null}
                            className="col-span-2"
                            onVariantChange={(variant) => {
                              field.onChange(variant.id);
                            }}
                          />
                        )}
                      />
                    )}
                  </div>

                  {/* TECHNIQUE */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold">Técnica</p>

                    <FormField
                      control={form.control}
                      name="printingTechniqueId"
                      render={({ field }) => (
                        <PrintingTechniqueSelector
                          value={field.value}
                          onValueChange={field.onChange}
                          techniques={filteredPrintingTechniques}
                        />
                      )}
                    />
                  </div>

                  {/* PRICE */}
                  {selectedTechnique && (
                    <div className="space-y-2">
                      <ProductPriceTiers
                        discounts={product.discounts}
                        printingTechnique={selectedTechnique}
                        quantity={quantity}
                        basePrice={product.price}
                      />
                    </div>
                  )}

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
                            minQuantity={effectiveMinQuantity}
                            maxQuantity={selectedVariant?.stock}
                            value={field.value}
                            onValueChange={(quantity) => {
                              field.onChange(quantity);
                            }}
                          />
                        )}
                      />
                    </div>

                    <Button
                      type="button"
                      size="lg"
                      className="uppercase h-12"
                      disabled={
                        !form.formState.isValid ||
                        quantity < effectiveMinQuantity
                      }
                      onClick={() => {
                        const unitPrice =
                          getMaxDiscountPrice(
                            product.price,
                            product.discounts,
                          ) ?? product.price;
                        trackPixelEvent("AddToCart", {
                          content_ids: [product.id],
                          content_name: product.name,
                          content_type: "product",
                          contents: [{ id: product.id, quantity }],
                          currency: "ARS",
                          value: unitPrice * quantity,
                          num_items: quantity,
                        });
                        setIsCustomizationOpen(true);
                      }}
                    >
                      <IoMdCart className="mr-2 text-xl" />
                      Personalizar mi producto
                    </Button>

                    <ProductCustomizationModalV2
                      partialValues={form.getValues()}
                      storeId={product.storeId}
                      printingAreas={filteredPrintingAreas}
                      isOpen={isCustomizationOpen}
                      onOpenChange={setIsCustomizationOpen}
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
}
