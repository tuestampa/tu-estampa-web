import { Link, useNavigate } from "react-router-dom";
import { Card } from "@/modules/shared/components/ui/card";
import vender from "@/assets/login1.png";
import comprar from "@/assets/login2.png";
export const GuestAccess = () => {
  const navigate = useNavigate();

  const handleBuyerAccess = () => {
    navigate("/registro", {state: { type: "customer" }});
  };

  const handleSellerAccess = () => {
    navigate("/registro", {state: { type: "store" }});
  };

  return (
    <div className="min-h-screen flex flex-col justify-center px-4 py-8 sm:py-12 md:py-16">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-semibold text-center mb-6 sm:mb-8 md:mb-12">
          Regístrate en tu estampa
        </h1>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 md:gap-8 justify-center items-stretch max-w-4xl mx-auto">
          <Card
            className="w-full sm:w-[280px] md:w-[300px] p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            onClick={handleBuyerAccess}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-base sm:text-lg">Yo quiero</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                COMPRAR
              </h2>
              <div className="my-4 sm:my-6 h-40 sm:h-48 md:h-52">
                <img
                  src={comprar}
                  alt="Comprar"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </Card>

          <Card
            className="w-full sm:w-[280px] md:w-[300px] p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg text-black"
            onClick={handleSellerAccess}
          >
            <div className="space-y-3 sm:space-y-4">
              <p className="text-base sm:text-lg">Yo quiero</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-primary">
                VENDER
              </h2>
              <div className="my-4 sm:my-6 h-40 sm:h-48 md:h-52">
                <img
                  src={vender}
                  alt="Vender"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </Card>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6 sm:mt-8 md:mt-10">
          ¿Ya tienes una cuenta?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
};
