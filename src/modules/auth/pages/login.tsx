import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/modules/shared/components/ui/tabs";
import AuthTitleSection from "../components/ui/auth-title-section";
import { Button } from "@/modules/shared/components/ui/button";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { Link } from "react-router-dom";
import LoginForm from "../components/forms/login-form";

const Login = () => {
  return (
    <>
      <AuthTitleSection title="Iniciar sesión" />

      <Tabs defaultValue="customer">
        <div className="flex flex-col sm:flex-row justify-between mb-3 space-y-2 sm:space-y-0">
          <Button variant="outline" size="icon" className="mx-auto sm:mx-0">
            <GitHubLogoIcon className="h-4 w-4" />
          </Button>

          <TabsList className="flex mx-auto sm:mx-0">
            <TabsTrigger value="customer">Comprador</TabsTrigger>
            <TabsTrigger value="store">Vendedor</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="customer">
          <LoginForm />
        </TabsContent>

        <TabsContent value="store">
          <h2>The stores form</h2>
        </TabsContent>
      </Tabs>

      <p className="text-xs mt-4 text-center sm:text-left">
        ¿No tienes una cuenta?{" "}
        <Link to="/registro" className="text-primary font-semibold">
          Registrate
        </Link>
      </p>
    </>
  );
};

export default Login;
