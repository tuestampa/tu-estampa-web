import axios from "@/modules/shared/components/axios";
import { env } from "@/modules/shared/config/env";
import { okResponse } from "@/modules/shared/dtos/ok-response";
import {
  uploadMediaResponse,
  type UploadMediaResponse,
} from "@/modules/media/dtos/upload-media-dto";

export async function uploadMedia(file: File): Promise<UploadMediaResponse> {
  const formData = new FormData();
  formData.set("file", file);

  const { data } = await axios.post(
    `${env.VITE_UNIFIED_API_URL}/v2/media/upload`,
    formData,
  );

  return okResponse(uploadMediaResponse).parse(data).data;
}
