import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { Order } from "../dtos/orders";
import axios from "@/modules/shared/components/axios";

export async function getOrders({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<Order>
> {
  const {
    data: { results, ...data },
  } = await axios.get<PaginatedResult<Omit<Order, "visibility">>>(
    "/v1/orders/",
    { params: criteria }
  );

  return {
    results: results.map((order) => ({
      ...order,
    })),
    ...data,
  };
}

export async function createOrder(data: OrderFormSchema): Promise<void> {
  await axios.post("/v1/orders/", data);
}
