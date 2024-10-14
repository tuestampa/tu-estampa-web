import { useMutation } from "@tanstack/react-query";
import { FaRegCircleCheck } from "react-icons/fa6";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { verifyEmail } from "../api/auth";
import { match } from "ts-pattern";
import LoadingSurface from "@/modules/shared/components/ui/loading-surface";
import { useEffect } from "react";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { AxiosError } from "axios";
import { IoWarningOutline } from "react-icons/io5";
import { useAuth } from "../context/auth-context";

const querySchema = z.object({
  token: z.string().min(1),
});

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, user } = useAuth();

  const parsedQuerySchema = querySchema.safeParse({
    token: searchParams.get("token"),
  });

  if (!parsedQuerySchema.success) {
    return <Navigate to="/" />;
  }

  const verifyEmailMutation = useMutation({
    mutationFn: verifyEmail,
    onSuccess: (data) => {
      login({ user: user!, token: data.token });
      setTimeout(() => navigate("/mi-cuenta/perfil"), 500);
      toast({
        title: "Verificación de correo",
        description: "Email verificado correctamente",
        className: "bg-green-500 text-white",
      });
    },
  });

  useEffect(() => {
    verifyEmailMutation.mutate({ token: parsedQuerySchema.data.token });
  }, [parsedQuerySchema.data.token]);
  // TODO: add resend code button
  return (
    <div className="container">
      <div className="my-28 flex flex-col items-center space-y-2">
        {match(verifyEmailMutation)
          .with({ status: "idle" }, () => null)
          .with({ status: "pending" }, () => <LoadingSurface />)
          .with({ status: "success" }, () => (
            <>
              <FaRegCircleCheck className="text-9xl text-success" />
              <p className="font-semibold text-lg">Email Verificado!</p>
            </>
          ))
          .with({ status: "error" }, (mutation) => {
            const error = mutation.error as AxiosError;

            if (error.response?.status === 400) {
              // @ts-ignore
              return (
                <>
                  <IoWarningOutline className="text-9xl text-red-500" />
                  <p className="font-semibold text-lg">
                    {/* @ts-ignore */}
                    {error.response.data.errors.token[0]}
                  </p>
                </>
              );
            }

            return (
              <p className="font-semibold text-lg">
                Ha ocurrido un error, no se pudo verificar el correo.
              </p>
            );
          })
          .exhaustive()}
      </div>
    </div>
  );
};

export default VerifyEmail;
