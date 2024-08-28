import axios from "@/modules/shared/components/axios";
import { ShippingMethod } from "../dtos/shipping-dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

export async function getShippingMethods(): Promise<ShippingMethod[]> {
  const { data } = await axios.get<OkResponse<ShippingMethod[]>>(
    "/v1/shipping/methods"
  );

  return data.data;
}
