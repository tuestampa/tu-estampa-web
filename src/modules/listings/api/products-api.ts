import { FullListingProduct } from "@/modules/listings/entities/product";
import { ProductId } from "../value-objects/product-id";
import axios from "@/modules/shared/components/axios";
import { env } from "@/modules/shared/config/env";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { paginatedResult } from "@/modules/shared/dtos/paginated-result";

export async function getOneById(id: ProductId): Promise<FullListingProduct> {
  const { data } = await axios.get<OkResponse<unknown>>(
    `${env.VITE_UNIFIED_API_URL}/v2/listings/products/${id}`,
  );

  return FullListingProduct.parse(data.data);
}

export async function getProducts({ criteria }: ConfigWithCriteria) {
  const { data } = await axios.get(
    `${env.VITE_UNIFIED_API_URL}/v2/listings/products`,
    { params: criteria },
  );

  return paginatedResult(FullListingProduct).parse(data);
}
