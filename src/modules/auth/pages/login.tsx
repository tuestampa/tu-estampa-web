import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/shared/components/ui/tabs";
import AuthTitleSection from "../components/ui/auth-title-section";
import { Button } from "@/modules/shared/components/ui/button";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { FcGoogle } from "react-icons/fc"; // Importa el ícono de Google
import { Link } from "react-router-dom";
import LoginForm from "../components/forms/login-form";
import { useGoogleLogin } from "@react-oauth/google";
import { env } from "@/modules/shared/config/env";

const GoToStoresLogin = () => {
  window.location.href = env.VITE_STORES_SITE_LOGIN_URL;
  return null;
};

const Login = () => {
  const loginWithGoogle = useGoogleLogin({
    onSuccess: async () => {
      // You would send the token to your backend to validate and create a session
      // const token = tokenResponse.access_token;
      // Handle the login logic with the token
    },
    onError: (error) => {
      console.error("Google Login Error:", error);
    },
  });
  return (
    <>
      <AuthTitleSection title="Iniciar sesión" />

      <Tabs defaultValue="customer">
        <div className="flex flex-col sm:flex-row justify-center items-center mb-3 space-y-2 sm:space-y-0">
          <div className="flex space-x-2 mx-auto sm:mx-0 items-center">
            <Button variant="outline" size="icon">
              <GitHubLogoIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => loginWithGoogle()}
            >
              <FcGoogle className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <TabsList className="flex mx-auto sm:mx-0 items-center bg-white gap-10">
          <TabsTrigger value="customer">Comprador</TabsTrigger>
          <TabsTrigger value="store">Vendedor</TabsTrigger>
        </TabsList>
        <TabsContent value="customer">
          <LoginForm />
        </TabsContent>

        <TabsContent value="store">
          {/* <h2>The stores form</h2> */}
          <GoToStoresLogin />
        </TabsContent>
      </Tabs>

      <p className="text-xs mt-4 ml-20 sm:text-left justify-center text-center">
        {" "}
        {/* Agregar la clase text-center */}
        ¿No tienes una cuenta?{" "}
        <Link to="/registro" className="text-primary font-semibold">
          Registrate
        </Link>
      </p>
    </>
  );
};

export default Login;
