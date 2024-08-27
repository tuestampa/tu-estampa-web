import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/modules/shared/components/ui/card";
import SectionTitle from "../../components/ui/section-title";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/modules/shared/components/ui/dialog";
import { DialogTrigger } from "@radix-ui/react-dialog";

const Shipping = () => {
  return (
    <div className="p-4">
      <SectionTitle>Mis Envios</SectionTitle>
      <div className="flex justify-center">
        <Dialog>
          <DialogTrigger asChild>
            <button>
              <Card className="w-full sm:w-[350px] border border-primary shadow-lg overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-primary text-center sm:text-left">
                    Consulta tu envio
                  </CardTitle>
                  <CardDescription className="text-center sm:text-left">
                    Ingresa tu guia para consultar el status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img
                    src="https://images.crunchbase.com/image/upload/c_pad,f_auto,q_auto:eco,dpr_1/ch4h1djiqj0ne0mjnhei"
                    alt="Tracking"
                    className="h-32 sm:h-24 w-full object-cover"
                  />
                </CardContent>
              </Card>
            </button>
          </DialogTrigger>
          <DialogContent className="flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-lg w-full sm:max-w-lg overflow-y-auto max-h-screen relative">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-center sm:text-left">
                  Consulta tu envio
                </DialogTitle>
                <button
                  onClick={() => {}}
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                >
                  &times;
                </button>
              </DialogHeader>
              <DialogDescription className="text-center sm:text-left">
                Ingresa tu guía para consultar el estado de tu envío.
              </DialogDescription>
              <iframe
                src="https://www.enviopack.com.ar/tracking"
                title="Consulta tu envio"
                className="w-full h-80 sm:h-96 border-0"
              ></iframe>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Shipping;
