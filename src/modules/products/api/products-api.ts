import {
  ListingProductDto,
  LogoPosition,
  ProductDetail,
} from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

export async function getProducts({
  criteria,
}: ConfigWithCriteria): Promise<PaginatedResult<ListingProductDto>> {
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
  const { data } = await axios.get<OkResponse<ProductDetail>>(
    `/v1/products/${id}`
  );

  return {
    ...data.data,
    images: data.data.images.map((i) => apiAsset(i)),
  };
}

export async function getLogoPositions(): Promise<
  PaginatedResult<LogoPosition>
> {
  const results = [
    {
      id: "23361c69-66d8-4c8f-907c-8e945ea1d333",
      name: "Arriba Centro",
    },
    {
      id: "96d5a58c-d712-4f72-a2eb-ae1d097f62ba",
      name: "Centro",
    },
    {
      id: "cac154dc-0ba8-4181-8dae-6b1a13bd74e5",
      name: "Abajo Centro",
    },
    {
      id: "0b674be2-3997-44f8-a5ea-7c6db4ceb4d1",
      name: "Izquierda Centro",
    },
    {
      id: "fb5c6a61-ed5d-43bb-a9be-ce7ffd84021e",
      name: "Derecha Centro",
    },
  ];

  return { results, page: 1, size: 1000, total: results.length };
}
