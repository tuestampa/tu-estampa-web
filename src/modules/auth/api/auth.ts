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
import { AuthUser } from "../dtos/auth-user";

type RegisterData = RegisterFormSchema & { id: string };

export async function register(data: RegisterData): Promise<void> {
  await axios.post("/v1/auth/register", data);
}

export async function login(data: LoginFormSchema): Promise<AuthInfo> {
  const { data: loginResData } = await axios.post<
    OkResponse<{ accessToken: string }>
  >("/v1/auth/login", data);

  const { data: profileResData } = await axios.get<OkResponse<AuthUser>>(
    "/v1/auth/profile",
    {
      headers: {
        Authorization: `Bearer ${loginResData.data.accessToken}`,
      },
    }
  );

  return {
    token: loginResData.data.accessToken,
    user: {
      id: profileResData.data.id,
      email: profileResData.data.email,
      firstName: profileResData.data.firstName,
      lastName: profileResData.data.lastName,
    },
  };
}

export async function registerStore(
  data: RegisterStoreFormSchema & { id: string }
): Promise<void> {
  await originalAxios.post(`${SystemInfo.storesApiUrl}/v1/auth/register`, data);
}
