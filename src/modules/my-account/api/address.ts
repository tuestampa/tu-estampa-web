import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { AddressFormSchema } from "../zod-schemas/address-schemas";
import axios from "@/modules/shared/components/axios";
import { Address } from "../dtos/address";

export async function getAddresses({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<Address>> {
  const {
    data: { results, ...data },
  } = await axios.get<PaginatedResult<Omit<Address, "visibility">>>(
    "/v1/account/addresses",
    { params: criteria }
  );

  return {
    results: results.map((address) => ({
      ...address,
    })),
    ...data,
  };
}

export async function createAddress(data: AddressFormSchema): Promise<void> {
  await axios.post("/v1/account/addresses", data);
}
