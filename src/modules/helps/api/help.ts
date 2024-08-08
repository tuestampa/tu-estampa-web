import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";
import { Help } from "../dto/help";
import axios from "@/modules/shared/components/axios";
import { HelpAddFormSchema } from "../zod-schemas/help-schema";

export async function getHelps({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<Help>
> {
  const {
    data: { results, ...data },
  } = await axios.get<PaginatedResult<Omit<Help, "visibility">>>(
    "/v1/helps-management/helps",
    { params: criteria }
  );

  return {
    results: results.map((help) => ({
      ...help,
      visibility: help.isActive ? "Si" : "No",
    })),
    ...data,
  };
}
export async function createAddHelp(data: HelpAddFormSchema): Promise<void> {
  await axios.post("/v1/helps-management/helps", data);
}

export async function deleteHelp(id: string): Promise<void> {
  await axios.delete(`/v1/helps-management/helps/${id}`);
}
