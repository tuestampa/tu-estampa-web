import { Button } from "@/modules/shared/components/ui/button";
import shippingJourneyBg from "@/assets/shipping_journey_bg.png";

const ShippingJourneySection = () => {
  return (
    <div
      className="py-16 md:py-24 lg:py-32 text-white"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${shippingJourneyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-4 md:space-y-6">
            <p className="text-lg md:text-xl">Desempaca la felicidad</p>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold">
              Comienza tu viaje aquí
            </h3>
          </div>
          <div className="space-y-4 md:space-y-6">
            <p className="text-lg md:text-xl">
              Descubra nuestro servicio de envío a medida.
            </p>
            <div>
              <Button className="py-3 px-6 md:py-4 md:px-7 lg:py-5 lg:px-8 text-sm md:text-base">
                Descubre más
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingJourneySection;
