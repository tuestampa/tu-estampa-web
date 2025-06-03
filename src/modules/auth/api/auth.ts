import axios from "@/modules/shared/components/axios";
import originalAxios from "axios";
import {
  ForgotPasswordFormSchema,
  LoginFormSchema,
  RegisterFormSchema,
  RegisterStoreFormSchema,
  ResetPasswordFormSchema,
} from "../zod-schemas/auth-schemas";
import { AuthInfo } from "../dtos/auth-info";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { env } from "@/modules/shared/config/env";
import { getProfile } from "@/modules/my-account/api/profile-api";

type RegisterData = RegisterFormSchema & { id: string };

export async function register(data: RegisterData): Promise<void> {
  await axios.post("/v1/auth/register", data);
}

export async function login(data: LoginFormSchema): Promise<AuthInfo> {
  const { data: loginResData } = await axios.post<
    OkResponse<{ accessToken: string }>
  >("/v1/auth/login", data);

  const profileResData = await getProfile(loginResData.data.accessToken);

  return {
    token: loginResData.data.accessToken,
    user: {
      id: profileResData.id,
      email: profileResData.email,
      firstName: profileResData.firstName,
      lastName: profileResData.lastName,
    },
  };
}

export async function loginStore(data: LoginFormSchema) {
  const { data: loginResData } = await axios.post<
    OkResponse<{ accessToken: string }>
  >(`${env.VITE_STORES_API_URL}/v1/auth/login`, data);

  return {
    token: loginResData.data.accessToken,
  };
}

export async function registerStore(
  data: RegisterStoreFormSchema & { id: string }
) {
  await originalAxios.post(`${env.VITE_STORES_API_URL}/v1/auth/register`, data);

  return await loginStore({ email: data.email, password: data.password });
}

export async function verifyEmail(data: {
  token: string;
}): Promise<{ token: string }> {
  const { data: resData } = await axios.post<
    OkResponse<{ accessToken: string }>
  >("/v1/auth/verify-email", data);

  return {
    token: resData.data.accessToken,
  };
}

export async function resendVerificationEmail(): Promise<void> {
  await axios.post("/v1/auth/resend-verification-email");
}

export async function sendForgotPasswordEmail(
  data: ForgotPasswordFormSchema
): Promise<void> {
  await axios.post("/v1/auth/forgot-password", data);
}

export async function resetPassword(
  data: ResetPasswordFormSchema
): Promise<void> {
  await axios.post("/v1/auth/reset-password", data);
}

export async function sendForgotPasswordEmailStore(
  data: ForgotPasswordFormSchema
): Promise<void> {
  await axios.post(`${env.VITE_STORES_API_URL}/v1/auth/forgot-password`, data);
}

export async function resetPasswordStore(
  data: ResetPasswordFormSchema
): Promise<void> {
  await axios.post(`${env.VITE_STORES_API_URL}/v1/auth/reset-password`, data);
}
