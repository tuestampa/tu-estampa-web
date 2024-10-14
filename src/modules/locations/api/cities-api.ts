import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { City } from "../dtos/cities-dtos";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import axios from "@/modules/shared/components/axios";

export async function getCities({
  criteria,
}: ConfigWithCriteria): Promise<PaginatedResult<City>> {
  const { data } = await axios.get<PaginatedResult<City>>("/v1/cities", {
    params: criteria,
  });

  return data;
}
