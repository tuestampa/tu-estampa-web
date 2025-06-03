import { useMutation } from "@tanstack/react-query";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { resetPassword, resetPasswordStore } from "../api/auth";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { useForm } from "react-hook-form";
import {
  resetPasswordFormSchema,
  ResetPasswordFormSchema,
} from "@/modules/auth/zod-schemas/auth-schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Input } from "@/modules/shared/components/ui/input";
import { Button } from "@/modules/shared/components/ui/button";
import { handleFormError } from "@/modules/shared/util/handle-form-error";
import AuthTitleSection from "@/modules/auth/components/ui/auth-title-section";

const querySchema = z.object({
  token: z.string().min(1),
  type: z.union([z.literal("customer"), z.literal("store")]),
});

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const parsedQuerySchema = querySchema.safeParse({
    token: searchParams.get("token"),
    type: searchParams.get("type"),
  });

  if (!parsedQuerySchema.success) {
    return <Navigate to="/" />;
  }

  const form = useForm<ResetPasswordFormSchema>({
    resolver: zodResolver(resetPasswordFormSchema),
    defaultValues: {
      password: "",
      token: parsedQuerySchema.data.token,
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPassword,
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
    onSuccess: () => {
      toast({
        title: "Recuperación de contraseña",
        description: "Contraseña restablecida correctamente.",
        className: "bg-green-500 text-white",
      });
      navigate("/login", { state: { type: parsedQuerySchema.data.type } });
    },
  });

  const resetPasswordStoreMutation = useMutation({
    mutationFn: resetPasswordStore,
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
    onSuccess: () => {
      toast({
        title: "Recuperación de contraseña",
        description: "Contraseña restablecida correctamente.",
        className: "bg-green-500 text-white",
      });
      navigate("/login", { state: { type: parsedQuerySchema.data.type } });
    },
  });

  const handleSubmit = (values: ResetPasswordFormSchema) => {
    if (parsedQuerySchema.data.type === "store") {
      resetPasswordStoreMutation.mutate(values);
    } else {
      resetPasswordMutation.mutate(values);
    }
  };

  return (
    <div className="py-20 space-y-3 mb-3 w-full max-w-md mx-auto px-4 sm:px-6 md:px-8">
      <AuthTitleSection title="Restablecer contraseña" />

      <p className="text-sm text-gray-500">
        Ingresa la nueva contraseña para restablecerla.
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input type="password" placeholder="Contraseña" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {form.formState.errors.token && (
            <FormField
              control={form.control}
              name="token"
              render={() => (
                <FormItem>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <Button
            type="submit"
            isLoading={
              resetPasswordMutation.isPending ||
              resetPasswordStoreMutation.isPending
            }
          >
            Restablecer
          </Button>
        </form>
      </Form>
    </div>
  );
}
