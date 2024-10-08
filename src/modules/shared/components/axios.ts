import { getAuth } from "@/modules/auth/util/auth-storage";
import * as Axios from "axios";
import qs from "qs";
import { env } from "../config/env";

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
  (error) => {
    if (
      error?.response?.status === 403 &&
      error?.response?.data?.errorCode === "EMAIL_NOT_VERIFIED"
    ) {
      window.location.href = `${env.VITE_WEB_SITE_URL}/email-no-verificado`;
    }
    return Promise.reject(error);
  }
);

export default axios;
