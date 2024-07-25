import { ListingProductDto, ProductDetail } from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { sleep } from "@/modules/shared/util/sleep";

export async function getProducts({
  criteria,
}: ConfigWithCriteria): Promise<PaginatedResult<ListingProductDto>> {
  await sleep(1000);
  const { data } = await axios.get<PaginatedResult<ListingProductDto>>(
    "/v1/products",
    { params: criteria }
  );

  return {
    ...data,
    results: data.results.map((p) => ({
      ...p,
      image: apiAsset(p.image),
    })),
  };
}

export async function addProductToFavorite(productId: string) {
  await axios.post(`/v1/products/${productId}/add-to-favorite`);
}

export async function deleteProductFromFavorite(productId: string) {
  await axios.delete(`/v1/products/${productId}/delete-from-favorite`);
}

export async function getProductDetails(id: string): Promise<ProductDetail> {
  // const { data } = await axios.get<OkResponse<ProductDetail>>(
  //   `/v1/products/${id}`
  // );
  // await sleep(1000);

  return {
    id,
    name: "Franela Camiseta Deportiva Wilson Deslavada 71553 Caballero",
    images: [
      "https://http2.mlstatic.com/D_NQ_NP_2X_829078-MLV49591645208_042022-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_968755-MLV49591645205_042022-F.webp",
      "https://http2.mlstatic.com/D_NQ_NP_2X_637690-MLV49591645207_042022-F.webp",
    ],
    categories: [{ id: "1adbae39-b00f-4b1a-8b99-63a60a59d38e", name: "Ropa" }],
    isFavorite: false,
    price: 100,
    shortDescription:
      "Quizas sean las dos Hamburguesas de carne 100% vacuno , con nuestra Salsa Bigmac y queso derretido, el toque de cebolla, el crocante de la Lechuga y pepinillos lo que la hace la hamburguesa mas famosa del mundo. Un sabor Unico.",
    store: {
      id: "061c4fbf-24be-4552-9ad0-9e69d8ef6361",
      name: "La tiendecita",
      logo: "https://http2.mlstatic.com/D_NQ_NP_644358-MLA74839365334_032024-G.jpg",
    },
    // Discount
    // discount: null,
    // discount: {
    //   type: "fixed",
    //   price: 90,
    // },
    discount: {
      type: "quantity",
      thresholds: [
        { quantity: 100, price: 90 },
        { quantity: 200, price: 85 },
        { quantity: 500, price: 70 },
      ],
    },

    // Simple product
    // type: "simple",
    // stock: 1000,

    // Variable product
    type: "variable",
    attributes: [
      {
        id: "9f4c51ba-1bad-42b4-90ae-b25beb252a08",
        name: "Talla",
        type: "label",
        options: [
          {
            id: "e8982ce9-dedf-44d2-9493-f7137f4b11cc",
            name: "Pequeño",
            value: "S",
          },
          {
            id: "a2636124-299b-4b4d-ba00-0160a1141212",
            name: "Mediano",
            value: "M",
          },
          {
            id: "7bf00a63-54e9-49dc-be2a-11c687be4847",
            name: "Grande",
            value: "XL",
          },
        ],
      },
      {
        id: "7b76065b-1e85-4636-8729-af14388ee3ed",
        name: "Color Primario",
        type: "color",
        options: [
          {
            id: "82b0098c-401e-4c14-89fe-f03d028ccdd5",
            name: "Amarillo",
            value: "#f0ff1f",
          },
          {
            id: "8c49693b-96ab-4bbf-b8a0-bcf6f770b2b2",
            name: "Verde",
            value: "#398c30",
          },
        ],
      },
    ],
    variants: [],
  };
}
