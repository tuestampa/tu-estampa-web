import ShippingInfoOfferWidget from "./shipping-info-offer-widget";
import technology from "@/assets/technology.png";
import logistic from "@/assets/logistic.png";
import bigData from "@/assets/big_data.png";

const offerWidgetsInfo = [
  {
    title: "Tecnología",
    description:
      "Te invitamos a experimentar la logística a través de la tecnología.",
    image: technology,
    buttonText: "Solicitar envios",
  },
  {
    title: "Logistica & Fulfillment.",
    description: "Nos hacemos cargo de toda tu logística.",
    image: logistic,
    buttonText: "Ver más",
  },
  {
    title: "Big Data.",
    description:
      "Conocé mejor tu operación y utilizá tu logística como estrategia de marketing para aumentar tus ventas.",
    image: bigData,
    buttonText: "Ver más",
  },
];

const ShippingWhatWeOfferSection = () => {
  return (
    <section className="bg-primary text-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-2 sm:mb-3 lg:mb-4">
          ¿Qué ofrecemos?
        </h3>
        <p className="text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 lg:mb-12 max-w-3xl">
          Te aportamos toda la información y las herramientas tecnológicas que
          necesitas para que tu operación sea más inteligente y escale al
          próximo nivel.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
          {offerWidgetsInfo.map((info) => (
            <ShippingInfoOfferWidget
              key={info.title}
              title={info.title}
              description={info.description}
              image={info.image}
              buttonText={info.buttonText}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShippingWhatWeOfferSection;
