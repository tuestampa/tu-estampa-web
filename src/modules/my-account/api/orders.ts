import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { OrderDetails, OrderListingDto } from "../dtos/orders";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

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

export async function getOneOrder(orderId: string): Promise<OrderDetails> {
  const { data } = await axios.get<OkResponse<OrderDetails>>(
    `/v1/orders/${orderId}`
  );

  return {
    ...data.data,
    items: data.data.items.map((item) => ({
      ...item,
      productImage: apiAsset(item.productImage),
      logo: apiAsset(item.logo),
    })),
    store: {
      id: data.data.store.id,
      logo: apiAsset(data.data.store.logo),
      name: data.data.store.name,
    },
  };
}
