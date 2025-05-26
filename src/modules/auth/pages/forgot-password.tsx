import { sendForgotPasswordEmail } from "@/modules/auth/api/auth";
import AuthTitleSection from "@/modules/auth/components/ui/auth-title-section";
import {
  forgotPasswordFormSchema,
  ForgotPasswordFormSchema,
} from "@/modules/auth/zod-schemas/auth-schemas";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Input } from "@/modules/shared/components/ui/input";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { handleFormError } from "@/modules/shared/util/handle-form-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const form = useForm<ForgotPasswordFormSchema>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: {
      email: "",
    },
  });

  const sendForgotPasswordEmailSchema = useMutation({
    mutationFn: sendForgotPasswordEmail,
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
    onSuccess: () => {
      form.reset();
      toast({
        title: "Correo enviado",
        description:
          "Te hemos enviado un correo para restablecer tu contraseña",
      });
      navigate("/login", { replace: true });
    },
  });

  const handleSubmit = (values: ForgotPasswordFormSchema) => {
    sendForgotPasswordEmailSchema.mutate(values);
  };

  return (
    <div className="py-20 space-y-3 mb-3 w-full max-w-md mx-auto px-4 sm:px-6 md:px-8">
      <AuthTitleSection title="Recuperar contraseña" />

      <p className="text-sm text-gray-500">
        Ingresa tu dirección de correo, te enviaremos un correo para restablecer
        tu contraseña
      </p>

      <Form {...form}>
        <form className="space-y-3" onSubmit={form.handleSubmit(handleSubmit)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            isLoading={sendForgotPasswordEmailSchema.isPending}
          >
            Enviar correo
          </Button>
        </form>
      </Form>
    </div>
  );
}
