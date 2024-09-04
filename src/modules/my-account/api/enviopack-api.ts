import axios from "@/modules/shared/components/axios";
import { EnviopackCredentials } from "../dtos/enviopack.dtos";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

export async function getEnviopackCredentials(): Promise<EnviopackCredentials> {
  const { data } = await axios.get<OkResponse<EnviopackCredentials>>(
    "/v1/account/enviopack-credentials"
  );

  return data.data;
}
