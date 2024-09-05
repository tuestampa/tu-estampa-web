import axios from "@/modules/shared/components/axios";
import {
  PickupResponse,
  ShippingMethod,
  ShippingResponse,
} from "../dtos/shipping-dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import {
  QuotePickupCostSchema,
  QuoteShippingCostSchema,
} from "../zod-schemas/shipping-zod-schemas";

export async function getShippingMethods(): Promise<ShippingMethod[]> {
  const { data } = await axios.get<OkResponse<ShippingMethod[]>>(
    "/v1/shipping/methods"
  );

  return data.data;
}

export async function getShippingQuotations(params: QuoteShippingCostSchema) {
  const { data } = await axios.get<OkResponse<ShippingResponse>>(
    "/v1/shipping/quotations",
    {
      params: {
        ...params,
        type: "shipping" satisfies ShippingResponse["type"],
      },
    }
  );

  return data.data;
}

export async function getPickupQuotation(params: QuotePickupCostSchema) {
  const { data } = await axios.get<OkResponse<PickupResponse>>(
    "/v1/shipping/quotations",
    {
      params: {
        ...params,
        type: "pickup" satisfies PickupResponse["type"],
      },
    }
  );

  return data.data;
}
