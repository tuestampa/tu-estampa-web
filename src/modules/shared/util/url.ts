import { env } from "../config/env";

export function apiAsset(path: string): string {
  if (path.startsWith("http") || path.startsWith("https")) {
    return path;
  }

  return `${env.VITE_ADMIN_API_URL}/${path}`;
}
