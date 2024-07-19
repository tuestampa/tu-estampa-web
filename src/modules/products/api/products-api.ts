import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { ListingProductDto } from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export async function getProducts({
  criteria,
}: ConfigWithCriteria): Promise<ListingProductDto[]> {
  const { data } = await axios.get<OkResponse<ListingProductDto[]>>(
    "/v1/products",
    { params: criteria }
  );

  return data.data.map((p) => ({
    ...p,
    image: apiAsset(p.image),
  }));
}

export async function addProductToFavorite(productId: string) {
  await axios.post(`/v1/products/${productId}/add-to-favorite`);
}

export async function deleteProductFromFavorite(productId: string) {
  await axios.delete(`/v1/products/${productId}/delete-from-favorite`);
}
