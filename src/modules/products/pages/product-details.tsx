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
import { match, P } from "ts-pattern";
import { calculateDiscountPercentage, cn } from "@/modules/shared/lib";
import ProductQuantityDiscountPrice from "../components/ui/product-quantity-discount-price";
import ProductDetailsPrice from "../components/ui/product-details-price";
import SectionTitle from "@/modules/my-account/components/ui/section-title";
import ImageFormField from "@/modules/shared/components/forms/image-form-field";
import { IoMdAdd, IoMdRemove } from "react-icons/io";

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

  return (
    <QueryMatcher queryResult={productDetailsQueryResult}>
      {(product) => (
        <div className="container">
          <div className="grid grid-cols-2">
            {/* IMAGES */}
            <ProductImagesCarousel images={product.images} />

            {/* INFORMATION */}
            <div className="space-y-4">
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

              {/* PRICE */}
              <div className="space-y-2">
                {/* <ProductDetailsSectionTitle title="Precio" /> */}

                <ProductDetailsPrice product={product} quantity={500} />
              </div>

              {/* QUANTITY */}
              <div className="flex justify-end pt-3">
                <SectionTitle className="mr-3">Unidades</SectionTitle>

                <div className="h-9 w-32 flex border shadow rounded-md">
                  <button
                    type="button"
                    className="h-9 w-9 flex-shrink-0 inline-flex items-center justify-center text-primary"
                  >
                    <IoMdRemove />
                  </button>
                  <input
                    type="number"
                    min={0}
                    className="
                      w-full text-sm focus:outline-none text-center
                      [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none
                    "
                  />
                  <button
                    type="button"
                    className="h-9 w-9 flex-shrink-0 inline-flex items-center justify-center text-primary"
                  >
                    <IoMdAdd />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            {/* VARIANTS */}
            <div className="space-y-3">
              <SectionTitle className="pb-2 border-b">Variaciones</SectionTitle>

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
            </div>

            {/* CUSTOMIZATION */}
            <div>
              <SectionTitle className="pb-2 border-b">
                Personalización
              </SectionTitle>

              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-square">
                  <ImageFormField name="logo" placeholder="Subir logo" />
                </div>

                <div className="space-y-3">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </QueryMatcher>
  );
};

export default ProductDetails;
