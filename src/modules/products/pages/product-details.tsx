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
import { Label } from "@/modules/shared/components/ui/label";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import generateArray from "@/modules/shared/util/generate-array";
import { FaRegCircleQuestion } from "react-icons/fa6";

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
            <div className="grid grid-cols-2">
              {/* IMAGES */}
              <ProductImagesCarousel images={product.images} />

              {/* INFORMATION */}
              <div className="space-y-5">
                {/* NAME */}
                <div className="flex items-start space-x-3">
                  <h2 className="text-2xl text-primary font-semibold">
                    {product.name}
                  </h2>

                  <ProductFavoriteButton
                    productId={product.id}
                    isFavorite={product.isFavorite}
                  />
                </div>

                {/* DESCRIPTION */}
                <p>{product.shortDescription}</p>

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

      <div className="container mt-20">
        <SectionTitle className="flex items-center">
          <FaRegCircleQuestion className="mr-2" /> Preguntas y respuestas
        </SectionTitle>

        <form className="space-y-2">
          <div className="space-y-2">
            <Label>Hacé una pregunta</Label>
            <Textarea placeholder="Escribí tu pregunta..." />
          </div>
          <div className="flex justify-end">
            <Button>Enviar</Button>
          </div>
        </form>

        <div className="space-y-4">
          {generateArray(5).map((i) => (
            <div
              key={i}
              className="space-y-1 border-b pb-4 text-sm last-of-type:border-b-0"
            >
              <p>
                Hola, buenas tardes. Tendrán disponibilidad para una orden de
                500 unidades?
              </p>
              <p className="pl-4 text-gray-500">
                - Si tenemos <i className="italic">28/06/2024</i>
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
