import { Outlet } from "react-router-dom";
import loginImage from "@/assets/login_shirt.png";

const AuthLayout = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
        <div className="w-full max-w-[450px] mx-auto lg:mx-0">
          <Outlet />
        </div>
        <div className="flex flex-col items-center lg:items-end">
          <div
            className="w-full max-w-[400px] p-3 aspect-[3/4] flex flex-col justify-between border-2 border-primary rounded-md bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${loginImage})` }}
          >
            <p className="p-2 bg-primary/80 text-xl lg:text-3xl text-primary-foreground text-center rounded-md">
              10% Menos después de registrarte
            </p>
            <p className="p-2 bg-primary/80 text-xl lg:text-3xl text-primary-foreground text-center rounded-md">
              Tienda DeTodito
            </p>
          </div>

          <div className="w-full max-w-[400px] mt-6 space-y-4 text-center lg:text-left">
            <p className="text-lg lg:text-xl font-semibold">
              ¡Precios hasta 30% más bajos con Tu Estampa!
            </p>
            <p className="text-sm lg:text-base">
              Accede a beneficios exclusivos con nuestro plan mensual. Cientos
              de clientes ya han probado y han aumentado sus ventas más de un
              25%.
            </p>
            <p className="text-sm lg:text-base">¡Empieza tu prueba ahora!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
