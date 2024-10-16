import { useParams } from "react-router-dom";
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
import { Form, FormField } from "@/modules/shared/components/ui/form";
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
import { getProductDiscountPrice } from "@/modules/shared/lib";

const techniques = [
  {
    id: "sublimation",
    name: "Sublimación",
  },
  {
    id: "dgt",
    name: "DGT",
  },
];

const ProductDetailsSectionTitle = ({ title }: { title: string }) => (
  <p className="text-sm font-semibold">{title}</p>
);

const ProductDetails = () => {
  let { id } = useParams();

  const form = useForm<ShoppingCartSchema>({
    resolver: zodResolver(shoppingCartSchema),
    defaultValues: defaultShoppingCartValues(),
  });

  const productDetailsQueryResult = getProductDetailsQuery(id!, {
    onSuccess: (data) => {
      form.setValue("storeId", data.storeId);

      if (data.type === "simple") {
        form.setValue("product", {
          id: data.id,
          name: data.name,
          image: data.images[0],
          price: data.price,
          discountPrice: getProductDiscountPrice(
            data.discount,
            form.getValues("quantity")
          ),
          type: "simple",
        });
      } else {
        form.setValue("product", {
          id: data.id,
          name: data.name,
          image: data.images[0],
          price: data.price,
          discountPrice: getProductDiscountPrice(
            data.discount,
            form.getValues("quantity")
          ),
          type: "variable",
          options: new Map(),
          variant: {} as unknown as any,
        });
      }
    },
  });

  const handleContinueShopping: React.MouseEventHandler<
    HTMLButtonElement
  > = async (e) => {
    const isValid = await form.trigger([
      "product",
      "printingTechnique",
      "customization",
    ]);

    if (!isValid) {
      e.preventDefault();

      const needsVariant: boolean =
        // @ts-ignore
        !!form.formState.errors.product?.variant?.attributesCombination
          ?.message;

      if (needsVariant) {
        toast({
          title: "Error",
          description:
            "Selecciona los atributos (talla, color, etc) del producto.",
          className: "bg-red-500 text-white",
        });
      }
    }
  };

  const quantity = form.watch("quantity");

  return (
    <>
      <QueryMatcher queryResult={productDetailsQueryResult}>
        {(product) => (
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* IMAGES */}
              <ProductImagesCarousel images={product.images} />

              {/* INFORMATION */}
              <Form {...form}>
                <div className="space-y-5">
                  {/* NAME */}
                  <div className="flex items-start justify-between space-x-3">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl text-primary font-semibold">
                      {product.name}
                    </h2>

                    <ProductFavoriteButton
                      productId={product.id}
                      isFavorite={product.isFavorite}
                    />
                  </div>

                  {/* DESCRIPTION */}
                  <p className="text-sm sm:text-base">{product.description}</p>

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

                              const options =
                                form.getValues("product.options") ?? new Map();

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
                                      (attribute) =>
                                        attribute.name === optionName.name
                                    )
                                  )
                              );

                              if (variantIndex < 0) {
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
                            {attribute.options.map((option) => (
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
                            ))}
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
                        <RadioGroup
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          className="grid grid-cols-2 gap-3"
                        >
                          {techniques.map((item) => (
                            <div key={item.id} className="flex items-center">
                              <RadioGroupItem
                                value={item.id}
                                id={item.id}
                                className="peer sr-only"
                              />
                              <RadioGroupButtonLabel htmlFor={item.id}>
                                {item.name}
                              </RadioGroupButtonLabel>
                            </div>
                          ))}
                        </RadioGroup>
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
                    <div className="flex items-center">
                      <SectionTitle className="mb-0 mr-3">
                        Unidades
                      </SectionTitle>

                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <QuantityInput
                            value={field.value}
                            onValueChange={(quantity) => {
                              field.onChange(quantity);

                              form.setValue(
                                "product.discountPrice",
                                getProductDiscountPrice(
                                  product.discount,
                                  quantity
                                )
                              );
                            }}
                          />
                        )}
                      />
                    </div>

                    <ProductCustomizationModal
                      form={form}
                      trigger={
                        <Button
                          type="button"
                          size="lg"
                          className="uppercase h-12"
                          onClick={handleContinueShopping}
                        >
                          <IoMdCart className="mr-2 text-xl" />
                          Continuar con la compra
                        </Button>
                      }
                    />
                  </div>
                </div>
              </Form>
            </div>
          </div>
        )}
      </QueryMatcher>

      <div className="mt-8">
        <ProductDetailsQuestions productId={id!} />
      </div>
    </>
  );
};

export default ProductDetails;
