import { Button } from "@/modules/shared/components/ui/button";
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
import { useState } from "react";
import { env } from "@/modules/shared/config/env";

const Register = () => {
  const [activeTab, setActiveTab] = useState<"customer" | "store">("customer");

  return (
    <>
      <AuthTitleSection title="Regístrate" />

      <Tabs
        defaultValue="customer"
        onValueChange={(value) => setActiveTab(value as "customer" | "store")}
      >
        <div className="mb-3">
          <div className="flex space-x-2 justify-center mb-4">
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

          <TabsList className="flex mx-auto sm:mx-0 items-center bg-white gap-10">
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
