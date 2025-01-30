import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "../../context/auth-context";
import { register } from "../../api/auth";
import { handleFormError } from "@/modules/shared/util/handle-form-error";
import {
  RegisterBuyerFormSchema,
  registerBuyerFormSchema,
} from "../../zod-schemas/auth-schemas";
import { Button } from "@/modules/shared/components/ui/button";
import { Input } from "@/modules/shared/components/ui/input";
import { Checkbox } from "@/modules/shared/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Link } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: async (_, variables) => {
      login(
        await loginToApi({
          email: variables.email,
          password: variables.password,
        })
      );
      navigate("/email-no-verificado");
    },
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
  });

  const form = useForm<RegisterBuyerFormSchema>({
    resolver: zodResolver(registerBuyerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      acceptTermsOfService: false,
      acceptNewsAndOffers: false,
    },
  });

  const onSubmit = (values: RegisterBuyerFormSchema) => {
    registerMutation.mutate({
      ...values,
      id: v4(),
    });
  };

  const registerWithGoogle = useGoogleLogin({
    onSuccess: async (response) => {
      // Handle Google registration
      console.log(response);
    },
    onError: (error) => {
      console.error("Google Registration Error:", error);
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex justify-center space-x-4 mb-6">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => registerWithGoogle()}
          >
            <img
              src="/src/assets/logo-google.svg"
              alt="Google"
              className="w-5 h-5"
            />
          </Button>
          <Button type="button" variant="outline" size="icon">
            <img
              src="/src/assets/logo-face.svg"
              alt="Facebook"
              className="w-5 h-5"
            />
          </Button>
          <Button type="button" variant="outline" size="icon">
            <img
              src="/src/assets/logo-mac.svg"
              alt="Apple"
              className="w-5 h-5"
            />
          </Button>
        </div>

        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              O regístrate con
            </span>
          </div>
        </div>

        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre y apellido</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Teléfono</FormLabel>
              <FormControl>
                <Input type="tel" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="acceptTermsOfService"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  He leído y acepto los{" "}
                  <Link to="/terminos-y-condiciones" className="text-primary">
                    Términos y Condiciones
                  </Link>{" "}
                  y las{" "}
                  <Link to="/politicas-de-privacidad" className="text-primary">
                    Políticas de Privacidad
                  </Link>
                </FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="acceptNewsAndOffers"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  Me gustaría recibir las últimas ofertas y novedades
                </FormLabel>
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full"
          disabled={registerMutation.isPending}
        >
          Registrarme
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-primary">
            Inicia sesión
          </Link>
        </p>
      </form>
    </Form>
  );
};

export default RegisterForm;
