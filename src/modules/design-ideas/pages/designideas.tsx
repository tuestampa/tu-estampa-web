import StepFlow from "@/modules/home/components/StepFlow";
import BannerAdSlider from "@/modules/home/components/banner-ad-slider";
import { stepsideasData } from "@/modules/home/data/steepsdata";
import Advertisements from "../components/advertisements";
import Imagepreview from "../components/image-preview";
import ImageSteps from "../components/image-steps";
import CustomCard from "@/modules/home/components/CustomCard";
import FrequentQuestions from "../components/frequent-questions";
import SliderPreview from "../components/slider-preview";
import { useState } from "react";
import { useProductQuestionsQuery } from "@/modules/products/queries/question-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import Pagination from "@/modules/shared/components/data-display/pagination";

const DesignIdeas = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [ProductQuestionsQueryResult] = useProductQuestionsQuery();

  return (
    <>
      <div>
        <BannerAdSlider
          bannerAds={[
            {
              id: "21cbaf1a-4d0b-4f9b-97c6-c43b1217ac95",
              image:
                "http://localhost:3001/banner-ads\\d2ef5c33-3dd9-44c2-a18c-396586f4701d.webp",
              url: "https://www.youtube.com/watch?v=NC6h1Oaz1rM",
            },
            {
              id: "a53db103-c706-436c-a1b6-a4b0228cc6a8",
              image:
                "http://localhost:3001/banner-ads\\1ffbf13c-6b28-4f17-a8a7-6f8283eaf223.webp",
              url: "http://localhost:5173/ads/banners/create",
            },
            {
              id: "93bd3308-5b90-4b30-b3ca-81c9f51f7daf",
              image:
                "http://localhost:3001/banner-ads\\0465c551-afe4-483b-93bf-2dc584e56ffb.webp",
              url: "https://docs.nestjs.com/techniques/file-upload#file-validation",
            },
            {
              id: "42fdc537-2a21-4e85-a803-f9030e6731ef",
              image:
                "http://localhost:3001/banner-ads\\d268fe62-c6c4-4f8e-8073-52bb0b3ba123.webp",
              url: "http://localhost:5173/ads/banners/create",
            },
          ]}
        />
      </div>
      <div className="container">
        <StepFlow steps={stepsideasData} />
      </div>
      <div className="container flex">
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
        <ImageSteps />
      </div>
      <div className="container">
        <StepFlow steps={stepsideasData} />
      </div>
      <div
        className=""
        style={{
          backgroundImage:
            "linear-gradient(90deg, #8725E8 50%, rgba(255,255,255,1) 50%)",
        }}
      >
        <div className="container flex flex-col lg:flex-row">
          <CustomCard
            title="Crea tus Regalos personalizados"
            parraph="Crea tus propios regalos originales personalizados para ti, tu familia o para vender online"
            text=""
            showButtons={false}
          />
          <img src="/src/assets/family.png" alt="" className="w-1/2" />
        </div>
      </div>

      <QueryMatcher queryResult={ProductQuestionsQueryResult}>
        {({ results: questions, totalPages }) => (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              {questions.map((question) => (
                <FrequentQuestions key={question.id} content={content} />
              ))}
            </div>
            {!!totalPages && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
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
