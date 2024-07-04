import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Swiper as SwiperClass } from "swiper/types";
import clsx from "clsx";
import gorrafrontal from "@/assets/gorra1.png";
import gorralateral from "@/assets/gorra2.png";

const images = [
  {
    id: 1,
    path: gorrafrontal,
  },
  {
    id: 2,
    path: gorralateral,
  },
  {
    id: 3,
    path: gorrafrontal,
  },
  {
    id: 4,
    path: gorralateral,
  },
  {
    id: 5,
    path: gorrafrontal,
  },
];

const SliderProduct = () => {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return (
    <>
      <div className=" w-1/2 hidden md:block mt-10 mb-10">
        <div className="relative">
          <Swiper
            onSwiper={setSwiper}
            onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
            autoHeight={true}
          >
            {images.map((image) => (
              <SwiperSlide key={image.id}>
                <div className="flex justify-center items-center h-64">
                  <img
                    src={image.path}
                    alt=""
                    className="rounded-xl w-96 h-64 object-contain"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="flex justify-center mt-6 space-x-10">
          {images.map((image, i) => (
            <img
              key={image.id}
              src={image.path}
              alt="NombreProducto"
              className={clsx(
                "h-16 w-16 rounded-xl border border-gray-100 shadow hover:shadow-md cursor-pointer object-cover",
                activeSlideIndex === i && "ring-2 ring-primary ring-opacity-75"
              )}
              onClick={() => {
                if (swiper) {
                  swiper.slideTo(i);
                }
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default SliderProduct;
