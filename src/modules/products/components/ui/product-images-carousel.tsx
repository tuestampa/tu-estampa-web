import { useState } from "react";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import "swiper/css";
import { cn } from "@/modules/shared/lib";

interface ProductImagesCarouselProps {
  images: string[];
}

const ProductImagesCarousel = ({ images }: ProductImagesCarouselProps) => {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  return (
    <div className="grid grid-cols-[90px_minmax(0,_1fr)]">
      <div className="w-20 space-y-3">
        {images.map((image, i) => (
          <img
            key={image}
            src={image}
            alt=""
            className={cn(
              "inline-block h-20 w-20 border border-gray-100 rounded shadow hover:shadow-md cursor-pointer object-contain",
              activeSlideIndex === i && "ring-2 ring-blue-300 ring-opacity-75"
            )}
            onMouseEnter={() => swiper?.slideTo(i)}
          />
        ))}
      </div>

      <div className="relative">
        <Swiper
          onSwiper={setSwiper}
          onSlideChange={(swiper) => setActiveSlideIndex(swiper.activeIndex)}
          autoHeight={true}
        >
          {images.map((image) => (
            <SwiperSlide key={image}>
              <img
                src={image}
                alt=""
                className="w-full aspect-square object-contain object-center"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductImagesCarousel;
