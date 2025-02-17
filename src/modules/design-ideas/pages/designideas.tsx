import BannerAdSlider from "@/modules/home/components/banner-ad-slider";
import Advertisements from "../components/advertisements";
import Imagepreview from "../components/image-preview";
import CustomCard from "@/modules/home/components/CustomCard";
import FrequentQuestions from "../components/frequent-questions";
import SliderPreview from "../components/slider-preview";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { useHelpsQuery } from "@/modules/helps/queries/help-queries";
import { useHomeDataQuery } from "@/modules/home/queries/home-queries";
import CombinedSteps from "@/modules/home/components/steeps";
const DesignIdeas = () => {
  const [homeDataResult] = useHomeDataQuery();

  const [helpQueryResult] = useHelpsQuery({
    criteria: {
      size: 8,
    },
  });

  return (
    <>
      <QueryMatcher queryResult={homeDataResult}>
        {({ bannerAds }) => <BannerAdSlider bannerAds={bannerAds} />}
      </QueryMatcher>

      <div className="container">
        <CombinedSteps />
      </div>
      <div className="container mx-auto px-4 flex flex-col md:flex-row">
        <Advertisements />
        <Imagepreview />
      </div>
      <div className="container">
        <SliderPreview />
      </div>
      <div className="container">
        <h2 className=" text-2xl text-center font-bold mt-10 mb-10 p-6">
          ¡Atrévete a personalizar regalos y sorprende a tus seres queridos!
        </h2>
        <CombinedSteps />
      </div>

      <div
        className=""
        style={{
          backgroundImage:
            "linear-gradient(90deg, #8725E8 60%, rgba(255,255,255,1) 100%)",
        }}
      >
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center justify-between">
          <div className="w-full lg:w-1/2 mb-8 lg:mb-0">
            <CustomCard
              title="Crea tus Regalos personalizados"
              parraph="Crea tus propios regalos originales personalizados para ti, tu familia o para vender online"
              text=""
              showButtons={false}
            />
          </div>
          <div className="w-full lg:w-1/2">
            <img
              src="/src/assets/family.png"
              alt="Familia"
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
      <div className="text-center mt-4 mb-4 p-4 text-2xl font-bold">
        <h2>Preguntas frecuentes de nuestros clientes</h2>
      </div>
      <QueryMatcher queryResult={helpQueryResult}>
        {(data) => (
          <div className="grid grid-cols-4 gap-4">
            {data.results.length > 0 ? (
              data.results.map((help) => (
                <FrequentQuestions key={help.id} name={help.name} />
              ))
            ) : (
              <p>No hay categorías de ayuda disponibles.</p>
            )}
          </div>
        )}
      </QueryMatcher>

      <div className="container">
        <div className="text-center mt-4 mb-4 text-2xl font-bold p-8">
          <h2>Regalos para toda ocación</h2>
        </div>
        <div className="mt-4 text-primary flex justify-between p-8">
          <p>Regalos con foto</p>
          <p>Regalos Día de la Madre</p>
          <p>Regalos San Valentín</p>
          <p>Regalos Día del Padre</p>
        </div>
      </div>
    </>
  );
};

export default DesignIdeas;
