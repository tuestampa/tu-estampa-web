import { sleep } from "@/modules/shared/util/sleep";
import {
  ProfileFormSchema,
  ProfilePasswordSchema,
} from "../zod-schemas/profile-schemas";
import axios from "@/modules/shared/components/axios";
import { AuthUser } from "@/modules/auth/dtos/auth-user";
import { OkResponse } from "@/modules/shared/dtos/ok-response";

export async function getProfile(accessToken?: string): Promise<AuthUser> {
  const headers = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

  const { data } = await axios.get<OkResponse<AuthUser>>("/v1/auth/profile", {
    headers: headers,
  });

  return data.data;
}

export async function updateProfile(data: ProfileFormSchema) {
  await axios.put("/v1/profile", data);
}

export async function updatePassword(_: ProfilePasswordSchema) {
  await sleep(300);

  // await axios.put("/v1/profile/password", data);
}
