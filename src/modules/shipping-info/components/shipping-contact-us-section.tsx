import { Button } from "@/modules/shared/components/ui/button";
import { Input } from "@/modules/shared/components/ui/input";

const ShippingContactUsSection = () => {
  return (
    <div className="container py-10 md:py-20 space-y-4 md:space-y-6 px-4 md:px-0">
      <h2 className="text-center text-3xl md:text-4xl lg:text-6xl font-bold">
        Contáctanos
      </h2>
      <p className="text-center text-base md:text-lg">
        Escríbenos y nos pondremos en contacto
      </p>
      <div className="flex flex-col md:flex-row justify-center items-center space-y-3 md:space-y-0 md:space-x-3">
        <Input
          placeholder="Correo electrónico"
          className="w-full md:w-80 h-12"
        />
        <Button className="w-full md:w-auto h-12 px-6">Enviar</Button>
      </div>
    </div>
  );
};

export default ShippingContactUsSection;
