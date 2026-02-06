import { z } from "zod";

const envSchema = z.object({
  VITE_WEB_API_URL: z.string().url(),
  VITE_WEB_SITE_URL: z.string().url(),
  VITE_STORES_API_URL: z.string().url(),
  VITE_STORES_SITE_URL: z.string().url(),
  VITE_STORES_SITE_LOGIN_URL: z.string().url(),
  VITE_ADMIN_API_URL: z.string().url(),
  VITE_UNIFIED_API_URL: z.string().url(),
});

const env = envSchema.parse(import.meta.env);

export { env };
