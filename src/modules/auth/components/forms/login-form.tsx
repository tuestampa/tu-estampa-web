import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useGoogleLogin } from "@react-oauth/google";
import { useAuth } from "../../context/auth-context";
import { login as loginToApi } from "../../api/auth";
import {
  LoginFormSchema,
  loginFormSchema,
} from "../../zod-schemas/auth-schemas";
import { Link } from "react-router-dom";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { Button } from "@/modules/shared/components/ui/button";
import { Input } from "@/modules/shared/components/ui/input";
import { handleFormError } from "@/modules/shared/util/handle-form-error";

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const loginMutation = useMutation({
    mutationFn: loginToApi,
    onSuccess: (authInfo) => {
      login(authInfo);
      navigate("/");
    },
    onError: handleFormError((key: any, message) =>
      form.setError(key, { message })
    ),
  });

  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormSchema) => {
    loginMutation.mutate(values);
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (response) => {
      // Handle Google login
      console.log(response);
    },
    onError: (error) => {
      console.error("Google Login Error:", error);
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
            onClick={() => loginWithGoogle()}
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
              O inicia sesión con
            </span>
          </div>
        </div>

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

        <div className="flex justify-end">
          <Link to="/recuperar-contrasena" className="text-sm text-primary">
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={loginMutation.isPending}
        >
          Iniciar sesión
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          ¿Primera vez en Tu Estampa?{" "}
          <Link to="/registro" className="text-primary">
            Regístrate
          </Link>
        </p>
      </form>
    </Form>
  );
};

export default LoginForm;
