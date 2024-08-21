import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { Category } from "../dtos/category";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import axios from "@/modules/shared/components/axios";
import { env } from "@/modules/shared/config/env";

export async function getCategories({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<Category>> {
  const { data } = await axios.get<
    PaginatedResult<Omit<Category, "visibility">>
  >(`${env.VITE_ADMIN_API_URL}/v1/catalog/categories`, { params: criteria });

  return data;
}
