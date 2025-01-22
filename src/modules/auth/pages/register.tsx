import { useState } from "react";
import RegisterForm from "../components/forms/register-form";
import RegisterSellerForm from "../components/forms/register-seller-form";
import { Button } from "@/modules/shared/components/ui/button";
//import AuthTitleSection from "../components/ui/auth-title-section";
import { useGoogleLogin } from "@react-oauth/google";

const Register = () => {
  const [userType, setUserType] = useState<"buyer" | "seller">("buyer");

  const registerWithGoogle = useGoogleLogin({
    onSuccess: async () => {
      // const token = tokenResponse.access_token;
      // Handle the registration logic with the token
    },
    onError: (error) => {
      console.error("Google Registration Error:", error);
    },
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      {/* <AuthTitleSection title="Regístrate" /> */}

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          {userType === "buyer" ? "Comprador" : "Vendedor"}
        </h1>
        <p className="text-center text-muted-foreground">
          {userType === "buyer" ? (
            <>
              ¿Cambiar a{" "}
              <Button
                variant="link"
                className="p-0 h-auto"
                onClick={() => setUserType("seller")}
              >
                vendedor
              </Button>
              ?
            </>
          ) : (
            <>
              ¿Cambiar a{" "}
              <Button
                variant="link"
                className="p-0 h-auto"
                onClick={() => setUserType("buyer")}
              >
                comprador
              </Button>
              ?
            </>
          )}
        </p>
      </div>

      {userType === "buyer" ? <RegisterForm /> : <RegisterSellerForm />}
    </div>
  );
};

export default Register;
