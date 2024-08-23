import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { Order } from "../dtos/orders";
import axios from "@/modules/shared/components/axios";

export async function getOrders({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<Order>
> {
  const { data } = await axios.get<PaginatedResult<Order>>("/v1/orders", {
    params: criteria,
  });

  return data;
}
