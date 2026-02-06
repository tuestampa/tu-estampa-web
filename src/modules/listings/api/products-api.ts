import {
  FullListingProduct,
  ProductId,
} from "@/modules/listings/dtos/product-dtos";
import axios from "@/modules/shared/components/axios";
import { env } from "@/modules/shared/config/env";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

export async function getOneById(id: ProductId): Promise<FullListingProduct> {
  const { data } = await axios.get<OkResponse<unknown>>(
    `${env.VITE_UNIFIED_API_URL}/v2/listings/products/${id}`,
  );

  return FullListingProduct.parse(data.data);
}
