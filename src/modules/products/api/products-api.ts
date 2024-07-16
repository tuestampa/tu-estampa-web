import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { ListingProductDto } from "../dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";

export async function getProducts(): Promise<ListingProductDto[]> {
  const { data } = await axios.get<OkResponse<ListingProductDto[]>>(
    "/v1/products"
  );

  return data.data.map((p) => ({
    ...p,
    image: apiAsset(p.image),
    isFavorite: Math.random() > 0.5,
  }));
}
