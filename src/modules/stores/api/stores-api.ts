import axios from "@/modules/shared/components/axios";
import { StoreDto } from "../dtos/store-dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { AxiosError } from "axios";
import { apiAsset } from "@/modules/shared/util/url";
import { PaginatedResult } from "@/modules/shared/dtos/paginated-result";
import { ConfigWithCriteria } from "@/modules/shared/util/criteria";

export async function getStores({ criteria }: ConfigWithCriteria = {}): Promise<
  PaginatedResult<StoreDto>
> {
  const { data } = await axios.get<PaginatedResult<StoreDto>>("/v1/stores", {
    params: criteria,
  });

  return {
    ...data,
    results: data.results.map((store) => ({
      ...store,
      banner: apiAsset(store.banner),
      logo: apiAsset(store.logo),
    })),
  };
}

export async function getStoreDetails(id: string): Promise<StoreDto | null> {
  const { data } = await axios
    .get<OkResponse<StoreDto>>(`/v1/stores/${id}`)
    .catch((e: AxiosError) => {
      if (e.response?.status === 404) {
        return { data: { data: null } };
      }

      throw e;
    });

  return data.data === null
    ? null
    : {
        ...data.data,
        banner: apiAsset(data.data.banner),
        logo: apiAsset(data.data.logo),
      };
}
