import { Button } from "@/modules/shared/components/ui/button";
import shipping from "@/assets/shipping.png";
import { cn } from "@/modules/shared/lib";

export interface ShippingHeroSectionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {}

const ShippingHeroSection = ({
  className,
  ...props
}: ShippingHeroSectionProps) => {
  return (
    <div
      className={cn(
        "container px-4 sm:px-6 md:px-8 py-8 md:py-12 lg:py-16",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-4 sm:space-y-6 lg:space-y-8 lg:pr-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold">
            Envios Rapidos, <br className="hidden sm:inline" />
            Seguros y a tiempo
          </h2>
          <p className="text-sm sm:text-base lg:text-lg">
            Reunimos todos los servicios logísticos en una misma plataforma,
            simplificando los costos y agilizando tus tiempos. Somos la solución
            tecnológica que estabas esperando para que la gestión de tu Tienda
            escale al próximo nivel.
          </p>
          <Button className="w-full sm:w-auto py-2 px-4 sm:py-3 sm:px-6">
            Solicitar envios
          </Button>
        </div>
        <div className="flex justify-center lg:justify-end">
          <img
            src={shipping}
            alt="Shipping illustration"
            className="max-h-[300px] sm:max-h-[400px] lg:max-h-[450px] w-full rounded-md object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ShippingHeroSection;
