import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { PaymentMethod } from "../dtos/payment-methods";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";

export async function getPaymentMethods({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<PaymentMethod>> {
  const { data } = await axios.get<PaginatedResult<PaymentMethod>>(
    "/v1/payment-methods",
    { params: criteria }
  );

  return {
    ...data,
    results: data.results.map((method) => ({
      ...method,
      image: apiAsset(method.image),
    })),
  };
}
