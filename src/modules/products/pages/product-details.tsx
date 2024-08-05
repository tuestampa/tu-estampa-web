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
import { useState } from "react";
import { Button } from "@/modules/shared/components/ui/button";
import { IoMdCart } from "react-icons/io";
import ProductDetailsQuestions from "../components/ui/product-details-questions";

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
  const productDetailsQueryResult = getProductDetailsQuery(id!);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <QueryMatcher queryResult={productDetailsQueryResult}>
        {(product) => (
          <div className="container">
            <div className="grid grid-cols-2 gap-3">
              {/* IMAGES */}
              <ProductImagesCarousel images={product.images} />

              {/* INFORMATION */}
              <div className="space-y-5">
                {/* NAME */}
                <div className="flex items-start justify-between space-x-3">
                  <h2 className="text-2xl text-primary font-semibold">
                    {product.name}
                  </h2>

                  <ProductFavoriteButton
                    productId={product.id}
                    isFavorite={product.isFavorite}
                  />
                </div>

                {/* DESCRIPTION */}
                <p>{product.description}</p>

                {/* ATTRIBUTES */}
                <div className="grid grid-cols-2 gap-3">
                  {product.type === "variable" &&
                    product.attributes.map((attribute) => (
                      <div key={attribute.id} className="space-y-2">
                        <ProductDetailsSectionTitle title={attribute.name} />

                        <RadioGroup
                          defaultValue={product.attributes[0].id}
                          className="flex"
                        >
                          {attribute.options.map((option) => (
                            <div key={option.id} className="flex items-center">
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
                  <RadioGroup
                    defaultValue="sublimation"
                    className="grid-cols-2"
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
                </div>

                {/* PRICE */}
                <div className="space-y-2">
                  <ProductDetailsPrice product={product} quantity={quantity} />
                </div>

                <div className="flex justify-between">
                  {/* QUANTITY */}
                  <div className="flex items-center">
                    <SectionTitle className="mb-0 mr-3">Unidades</SectionTitle>

                    <QuantityInput
                      value={quantity}
                      onValueChange={setQuantity}
                    />
                  </div>

                  <Button size="lg" className="uppercase h-12">
                    <IoMdCart className="mr-2 text-xl" />
                    Continuar con la compra
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </QueryMatcher>

      <ProductDetailsQuestions productId={id!} />
    </>
  );
};

export default ProductDetails;
