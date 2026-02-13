import { z } from "zod";

export const uploadMediaResponse = z.object({
  key: z.string(),
  url: z.string().url(),
  originalName: z.string(),
  contentType: z.string(),
  size: z.number(),
});

export type UploadMediaResponse = z.infer<typeof uploadMediaResponse>;
