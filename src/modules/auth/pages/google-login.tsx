import { useAuth } from "@/modules/auth/context/auth-context";
import { useProfileQuery } from "@/modules/my-account/queries/profile-queries";
import LoadingSurface from "@/modules/shared/components/ui/loading-surface";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";

const querySchema = z.object({
  token: z.string().min(1),
});

export const GoogleLogin = () => {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();

  const parsedQuerySchema = querySchema.safeParse({
    token: searchParams.get("token"),
  });

  const [queryResult] = useProfileQuery({
    accessToken: parsedQuerySchema.success
      ? parsedQuerySchema.data.token
      : undefined,
    enabled: parsedQuerySchema.success,
  });

  if (!parsedQuerySchema.success || queryResult.isError) {
    return <Navigate to="/" />;
  }

  if (queryResult.isSuccess) {
    login({ user: queryResult.data!, token: parsedQuerySchema.data.token });
    setTimeout(() => navigate("/mi-cuenta/perfil"), 500);
  }

  return <LoadingSurface />;
};
