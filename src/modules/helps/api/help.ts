import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { Help } from "../dto/help";
import axios from "@/modules/shared/components/axios";
import { HelpAddFormSchema } from "../zod-schemas/help-schema";
import { HelpCategory } from "../hooks/helpService";
import { env } from "@/modules/shared/config/env";
import { apiAsset } from "@/modules/shared/util/url";

export const getHelps = async ({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<Help>
> => {
  const { data } = await axios.get<PaginatedResult<Help>>(
    `${env.VITE_ADMIN_API_URL}/v1/helps`,
    { params: criteria }
  );

  return {
    ...data,
    results: data.results.map((item) => ({
      ...item,
    })),
  };
};
export async function createAddHelp(data: HelpAddFormSchema): Promise<void> {
  await axios.post("/v1/helps", data);
}

export async function deleteHelp(id: string): Promise<void> {
  await axios.delete(`/v1/helps/${id}`);
}

export const getHelpCategories = async ({
  criteria,
}: ConfigWithCriteria = {}): Promise<PaginatedResult<HelpCategory>> => {
  const { data } = await axios.get<PaginatedResult<HelpCategory>>(
    `${env.VITE_ADMIN_API_URL}/v1/helps/categories`,
    { params: criteria }
  );

  return {
    ...data,
    results: data.results.map((item) => ({
      ...item,
      icon: apiAsset(item.icon),
    })),
  };
};
