import {
  ListingProductDto,
  LogoPosition,
  ProductDetail,
  ProductFilter,
} from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { sortPriceListByPriceFromHighestToLowest } from "@/modules/shared/lib";
import { env } from "@/modules/shared/config/env";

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
    basePrice: sortPriceListByPriceFromHighestToLowest(data.data.prices)[0],
    store: {
      ...data.data.store,
      logo: apiAsset(data.data.store.logo),
    },
  };
}

export async function getLogoPositions({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<LogoPosition>> {
  const {
    data: { results, ...data },
  } = await axios.get<PaginatedResult<LogoPosition>>(
    `${env.VITE_STORES_API_URL}/v1/logo-positions`,
    {
      params: criteria,
    }
  );

  return {
    results,
    ...data,
  };
}

export async function getProductFilters(): Promise<ProductFilter[]> {
  const { data } = await axios.get<OkResponse<ProductFilter[]>>(
    "/v1/listings/product-filters"
  );

  return data.data;
}
