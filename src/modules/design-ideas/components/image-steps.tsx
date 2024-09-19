import step1 from "@/assets/1.svg";
import step2 from "@/assets/2.svg";
import step3 from "@/assets/3.svg";

const ImageSteps = () => {
  return (
    <>
      <div className="text-center text-2xl font-bold mb-10 mt-10">
        <p>Como conseguir tus propios productos personalizados</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 justify-items-center mt-4">
        <div className="flex justify-center items-center">
          <img
            src={step1}
            alt="Step 1"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>
        <div className="flex justify-center items-center">
          <img
            src={step2}
            alt="Step 2"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>
        <div className="flex justify-center items-center">
          <img
            src={step3}
            alt="Step 3"
            className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          />
        </div>
      </div>
    </>
  );
};

export default ImageSteps;
