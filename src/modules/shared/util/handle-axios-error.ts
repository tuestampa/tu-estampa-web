import { AxiosError } from "axios";

export function handleAxiosError<T extends string>(
  error: AxiosError,
  setError: (key: T, error: string) => void
) {
  if (error.response?.status === 400) {
    const data = error.response?.data as { errors: Record<string, string[]> };

    for (const [key, errors] of Object.entries<string[]>(data.errors)) {
      setError(key as T, errors[0]);
    }
  }
}
