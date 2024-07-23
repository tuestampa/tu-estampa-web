import { ListingProductDto } from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";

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
