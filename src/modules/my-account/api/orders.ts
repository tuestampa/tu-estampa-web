import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { OrderListingDto } from "../dtos/orders";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";

export async function getOrders({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<OrderListingDto>
> {
  const { data } = await axios.get<PaginatedResult<OrderListingDto>>(
    "/v1/orders",
    {
      params: criteria,
    }
  );

  return {
    ...data,
    results: data.results.map((order) => ({
      ...order,
      store: {
        ...order.store,
        logo: apiAsset(order.store.logo),
      },
    })),
  };
}
