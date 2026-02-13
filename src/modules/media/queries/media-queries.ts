import { useMutation } from "@tanstack/react-query";
import { uploadMedia } from "@/modules/media/api/media-api";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { isAxios401 } from "@/modules/shared/components/axios";
import { deleteAuth } from "@/modules/auth/util/auth-storage";
import { useLocation, useNavigate } from "react-router-dom";
import { type UploadMediaResponse } from "@/modules/media/dtos/upload-media-dto";

interface UseUploadMediaOptions {
  onSuccess?: (data: UploadMediaResponse) => void;
}

export function useUploadMedia({ onSuccess }: UseUploadMediaOptions = {}) {
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  return useMutation({
    mutationFn: uploadMedia,
    onSuccess,
    onError: (error) => {
      if (isAxios401(error)) {
        toast({
          title: "Error al subir imagen",
          description: "Debes iniciar sesión, haz click aquí para continuar",
          className: "bg-red-500 text-white",
          onClick: () => {
            deleteAuth();
            navigate("/login", { state: { redirectTo: location.pathname } });
          },
        });
      } else {
        toast({
          title: "Error al subir imagen",
          description: "No se pudo subir la imagen, inténtalo de nuevo",
          className: "bg-red-500 text-white",
        });
      }
    },
  });
}
