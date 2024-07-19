import axios from "@/modules/shared/components/axios";
import originalAxios from "axios";
import {
  LoginFormSchema,
  RegisterFormSchema,
  RegisterStoreFormSchema,
} from "../zod-schemas/auth-schemas";
import { AuthInfo } from "../dtos/auth-info";
import { SystemInfo } from "@/modules/shared/util/system-info";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

type RegisterData = RegisterFormSchema & { id: string };

export async function register(data: RegisterData): Promise<void> {
  await axios.post("/v1/auth/register", data);
}

export async function login(data: LoginFormSchema): Promise<AuthInfo> {
  const { data: resData } = await axios.post<
    OkResponse<{ accessToken: string }>
  >("/v1/auth/login", data);

  return {
    token: resData.data.accessToken,
    user: {
      // TODO: Pass the actual data
      id: "97c6a3bf-eb52-46d5-8cb9-c2a3c32a118d",
      email: data.email,
      firstName: "Alexis",
      lastName: "Navarro",
    },
  };
}

export async function registerStore(
  data: RegisterStoreFormSchema & { id: string }
): Promise<void> {
  await originalAxios.post(`${SystemInfo.storesApiUrl}/v1/auth/register`, data);
}
