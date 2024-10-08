import { Button } from "@/modules/shared/components/ui/button";
import { IoMail } from "react-icons/io5";

export const EmailNotVerified = () => {
  return (
    <div className="container py-14 max-w-[450px]">
      <div className="text-center">
        <span className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full">
          <IoMail className="text-4xl text-white opacity-70" />
        </span>
      </div>
      <div className="text-center text-3xl mt-4">
        Verifica tu dirección de correo electrónico
      </div>
      <div className="text-center text-gray-800 mt-4">
        Se ha envíado un link de verificación.
      </div>
      <div className="text-center text-gray-800">
        Haz click en el link para completar el proceso.
      </div>
      <div className="text-center mt-4">
        <Button type="button" size="lg">
          Reenviar correo de verificación
        </Button>
      </div>
    </div>
  );
};

export default EmailNotVerified;
