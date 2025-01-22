import { useState } from "react";
import LoginForm from "../components/forms/login-form";
import { Button } from "@/modules/shared/components/ui/button";
//import AuthTitleSection from "../components/ui/auth-title-section";
import { useGoogleLogin } from "@react-oauth/google";
import { env } from "@/modules/shared/config/env";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { FcGoogle } from "react-icons/fc";

const GoToStoresLogin = () => {
  window.location.href = env.VITE_STORES_SITE_LOGIN_URL;
  return null;
};

const Login = () => {
  const [userType, setUserType] = useState<"buyer" | "seller">("buyer");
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
    <div className="container mx-auto px-4 py-8 max-w-md">
      {/* <AuthTitleSection title="Iniciar sesión" /> */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          Iniciar sesión como...
        </h1>
        <div className="flex justify-center gap-2">
          <Button
            variant={userType === "buyer" ? "default" : "outline"}
            onClick={() => setUserType("buyer")}
          >
            Comprador
          </Button>
          <Button
            variant={userType === "seller" ? "default" : "outline"}
            onClick={() => setUserType("seller")}
          >
            Vendedor
          </Button>
        </div>
      </div>

      {userType === "buyer" ? (
        <LoginForm />
      ) : (
        <div className="flex flex-col sm:flex-row justify-between mb-3 space-y-2 sm:space-y-0">
          <div className="flex space-x-2 mx-auto sm:mx-0">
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
          <GoToStoresLogin />
        </div>
      )}
    </div>
  );
};

export default Login;
