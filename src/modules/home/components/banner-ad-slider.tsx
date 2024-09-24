import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { BannerAdDto } from "../dtos/home.dtos";

export interface SwipperHomeProps {
  bannerAds: BannerAdDto[];
}

const BannerAdSlider = ({ bannerAds }: SwipperHomeProps) => {
  return (
    <div className="flex">
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
        }}
      >
        {bannerAds.map((banner) => (
          <SwiperSlide
            key={banner.id}
            className="h-[200px] sm:h-[300px] md:h-[400px]"
          >
            <a href={banner.url}>
              <img
                src={banner.image}
                alt=""
                className="h-full w-full object-cover object-center"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerAdSlider;
