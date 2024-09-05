import { Button } from "@/modules/shared/components/ui/button";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { FcGoogle } from "react-icons/fc"; // Importa el ícono de Google
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/shared/components/ui/tabs";
import RegisterForm from "../components/forms/register-form";
import { Link } from "react-router-dom";
import AuthTitleSection from "../components/ui/auth-title-section";
import RegisterStoreForm from "../components/forms/register-store-form";
import { useGoogleLogin } from "@react-oauth/google";

const Register = () => {
  const registerWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const token = tokenResponse.access_token;
      // Handle the registration logic with the token
    },
    onError: (error) => {
      console.error("Google Registration Error:", error);
    },
  });
  return (
    <>
      <AuthTitleSection title="Regístrate" />

      <Tabs defaultValue="customer">
        <div className="flex justify-between mb-3">
          <div className="flex space-x-2">
            <Button variant="outline" size="icon">
              <GitHubLogoIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => registerWithGoogle()}
            >
              <FcGoogle className="h-4 w-4" />
            </Button>
          </div>

          <TabsList>
            <TabsTrigger value="customer">Comprador</TabsTrigger>
            <TabsTrigger value="store">Vendedor</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="customer">
          <RegisterForm />
        </TabsContent>

        <TabsContent value="store">
          <RegisterStoreForm />
        </TabsContent>
      </Tabs>

      <p className="text-xs">
        ¿Ya tienes una cuenta?{" "}
        <Link to="/login" className="text-primary font-semibold">
          Iniciar sesión
        </Link>
      </p>
    </>
  );
};

export default Register;
