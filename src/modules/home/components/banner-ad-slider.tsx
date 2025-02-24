import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { BannerAdDto } from "../dtos/home.dtos";
import { useRef } from "react";
import SwiperPrevButton from "@/modules/shared/components/ui/swiper-prev-button";
import SwiperNextButton from "@/modules/shared/components/ui/swiper-next-button";

export interface SwipperHomeProps {
  bannerAds: BannerAdDto[];
}

const BannerAdSlider = ({ bannerAds }: SwipperHomeProps) => {
  const swiperRef = useRef<SwiperType>();

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        spaceBetween={20}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {bannerAds.map((banner) => (
          <SwiperSlide
            key={banner.id}
            className="h-[200px] sm:h-[300px] md:h-[450px]"
          >
            <img
              src={banner.image}
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <SwiperPrevButton
        onClick={() => swiperRef.current?.slidePrev()}
        className="left-0"
      />
      <SwiperNextButton
        onClick={() => swiperRef.current?.slideNext()}
        className="right-0"
      />
    </div>
  );
};

export default BannerAdSlider;
