import { deleteAuth, getAuth } from "@/modules/auth/util/auth-storage";
import * as Axios from "axios";
import qs from "qs";
import { env } from "../config/env";
import { toast } from "./ui/use-toast";

export function isAxios404(error: any): error is Axios.AxiosError {
  return error instanceof Axios.AxiosError && error.response?.status === 404;
}

export function isAxios401(error: any): error is Axios.AxiosError {
  return error instanceof Axios.AxiosError && error.response?.status === 401;
}

const axios = Axios.default.create({
  baseURL: env.VITE_WEB_API_URL,
  paramsSerializer: (params) => qs.stringify(params),
});

axios.interceptors.request.use((request) => {
  const authInfo = getAuth();

  if (authInfo && !request.headers.Authorization) {
    request.headers.Authorization = `Bearer ${authInfo.token}`;
  }

  return request;
});

axios.interceptors.response.use(
  (response) => response,
  (error: Axios.AxiosError<any>) => {
    if (
      error?.response?.status === 403 &&
      error?.response?.data?.errorCode === "EMAIL_NOT_VERIFIED"
    ) {
      window.location.href = `${env.VITE_WEB_SITE_URL}/email-no-verificado`;
    }

    if (
      error.response?.status === 401 &&
      error.response.data.message === "Unauthorized"
    ) {
      toast({
        title: "Debes iniciar sesión.",
        description: "Haz click para ir al inicio de sesión",
        className: "bg-red-500 text-white",
        onClick: () => {
          deleteAuth();
          window.location.href = `${env.VITE_WEB_SITE_URL}/login`;
        },
      });
    }

    return Promise.reject(error);
  }
);

export default axios;
