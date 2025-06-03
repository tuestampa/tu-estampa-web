import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/shared/components/ui/tabs";
import AuthTitleSection from "../components/ui/auth-title-section";
import { Button } from "@/modules/shared/components/ui/button";
import { FcGoogle } from "react-icons/fc"; // Importa el ícono de Google
import { Link, useLocation } from "react-router-dom";
import LoginForm from "../components/forms/login-form";
import { env } from "@/modules/shared/config/env";
import { useState } from "react";
import LoginStoreForm from "@/modules/auth/components/forms/login-store-form";

const Login = () => {
  const location = useLocation();
  const type = location.state?.type ?? "customer";
  const [activeTab, setActiveTab] = useState<"customer" | "store">(type);

  return (
    <>
      <AuthTitleSection title="Iniciar sesión" />

      <Tabs
        defaultValue={type}
        onValueChange={(value) => setActiveTab(value as "customer" | "store")}
      >
        <div className="mb-3">
          <div className="flex space-x-2 mx-auto sm:mx-0 justify-center mb-4">
            <a
              href={`${
                activeTab === "customer"
                  ? env.VITE_WEB_API_URL
                  : env.VITE_STORES_API_URL
              }/v1/auth/google`}
            >
              <Button variant="outline" size="icon">
                <FcGoogle className="h-4 w-4" />
              </Button>
            </a>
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
          <LoginStoreForm />
        </TabsContent>
      </Tabs>

      <p className="w-full max-w-md mx-auto px-4 sm:px-6 md:px-8 text-xs mt-4 flex items-center justify-between">
        <Link
          to="/olvide-mi-contrasena"
          state={{ type: activeTab }}
          className="text-primary font-semibold"
        >
          Olvide mi contraseña
        </Link>

        <Link
          to="/registro"
          state={{ type: activeTab }}
          className="text-primary font-semibold"
        >
          Registrate
        </Link>
      </p>
    </>
  );
};

export default Login;
