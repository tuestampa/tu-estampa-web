import axios from "@/modules/shared/components/axios";
import {
  PickupResponse,
  Shipping,
  ShippingDetails,
  ShippingMethod,
  ShippingQuotationV2Dto,
  ShippingResponse,
} from "../dtos/shipping-dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import {
  GetShippingQuotationsSchema,
  QuotePickupCostSchema,
  QuoteShippingCostSchema,
} from "../zod-schemas/shipping-zod-schemas";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { apiAsset } from "@/modules/shared/util/url";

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

export async function getShippingQuotationsV2(
  dto: GetShippingQuotationsSchema
) {
  const { data } = await axios.post<OkResponse<ShippingQuotationV2Dto[]>>(
    "/v2/shipping/quotations",
    dto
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

export async function getShippings({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<Shipping>> {
  const { data } = await axios.get<PaginatedResult<Shipping>>("/v1/shippings", {
    params: criteria,
  });

  return {
    ...data,
    results: data.results.map((shipping) => ({
      ...shipping,
      tag: shipping.tag ? apiAsset(shipping.tag) : null,
    })),
  };
}

export async function getOneShipping(id: string): Promise<ShippingDetails> {
  const { data } = await axios.get<OkResponse<ShippingDetails>>(
    `/v1/shippings/${id}`
  );

  return data.data;
}
