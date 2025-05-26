import {
  sendForgotPasswordEmail,
  sendForgotPasswordEmailStore,
} from "@/modules/auth/api/auth";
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
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/modules/shared/components/ui/tabs";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { handleFormError } from "@/modules/shared/util/handle-form-error";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const type = location.state?.type ?? "customer";
  const [activeTab, setActiveTab] = useState<"customer" | "store">(type);
  const form = useForm<ForgotPasswordFormSchema>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: {
      email: "",
    },
  });

  const sendForgotPasswordEmailMutation = useMutation({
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

  const sendForgotPasswordEmailStoreMutation = useMutation({
    mutationFn: sendForgotPasswordEmailStore,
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
    if (activeTab === "store") {
      sendForgotPasswordEmailStoreMutation.mutate(values);
    } else {
      sendForgotPasswordEmailMutation.mutate(values);
    }
  };

  return (
    <div className="py-20 space-y-3 mb-3 w-full max-w-md mx-auto px-4 sm:px-6 md:px-8">
      <AuthTitleSection title="Recuperar contraseña" />

      <Tabs
        defaultValue={type}
        onValueChange={(value) => setActiveTab(value as "customer" | "store")}
      >
        <TabsList className="flex mx-auto sm:mx-0 items-center bg-white gap-10">
          <TabsTrigger value="customer">Comprador</TabsTrigger>
          <TabsTrigger value="store">Vendedor</TabsTrigger>
        </TabsList>
      </Tabs>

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

          <div className="flex items-center justify-between">
            <Button
              type="submit"
              isLoading={
                sendForgotPasswordEmailMutation.isPending ||
                sendForgotPasswordEmailStoreMutation.isPending
              }
            >
              Enviar correo
            </Button>

            <Link
              to="/login"
              state={{ type }}
              className="text-xs text-primary font-semibold"
            >
              Iniciar sesión
            </Link>
          </div>
        </form>
      </Form>
    </div>
  );
}
