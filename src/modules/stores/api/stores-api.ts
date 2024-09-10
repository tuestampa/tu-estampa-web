import axios from "@/modules/shared/components/axios";
import { StoreDto } from "../dtos/store-dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { AxiosError } from "axios";
import { apiAsset } from "@/modules/shared/util/url";

export async function getStoreDetails(id: string): Promise<StoreDto | null> {
  await new Promise((res) => setTimeout(res, 3000));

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
