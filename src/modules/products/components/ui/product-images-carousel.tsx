import { useState } from "react";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { cn } from "@/modules/shared/lib";
import { ScrollArea } from "@/modules/shared/components/ui/scroll-area";
import { Pagination } from "swiper/modules";
import { useMd } from "@/modules/shared/hooks/use-tailwind-breakpoints";

interface ProductImagesCarouselProps {
  images: string[];
}

const ProductImagesCarousel = ({ images }: ProductImagesCarouselProps) => {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const matchesMd = useMd();

  return (
    <div className="grid grid-cols-1 md:grid-cols-[90px_minmax(0,_1fr)]">
      {matchesMd && (
        <ScrollArea className="w-24 h-[33rem]">
          <div className="pl-1 pr-2">
            {images.map((image, i) => (
              <img
                key={image}
                src={image}
                alt=""
                className={cn(
                  "inline-block h-20 w-20 mb-3 border border-gray-100 rounded shadow hover:shadow-md cursor-pointer object-contain",
                  activeSlideIndex === i &&
                    "ring-2 ring-blue-300 ring-opacity-75"
                )}
                onMouseEnter={() => swiper?.slideTo(i)}
              />
            ))}
          </div>
        </ScrollArea>
      )}

      <div className="relative">
        <Swiper
          modules={[Pagination]}
          pagination={{
            clickable: true,
            enabled: !matchesMd,
          }}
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
