import { AxiosError } from "axios";
import { handleAxiosError } from "./handle-axios-error";

export const handleFormError =
  <T extends string>(setError: (key: T, error: string) => void) =>
  (error: unknown) => {
    if (error instanceof AxiosError) {
      handleAxiosError(error, setError);
    }
  };
