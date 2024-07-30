// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import image from "@/assets/image1.png";
import "swiper/css";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { BannerAdDto } from "../dtos/home.dtos";

export interface SwipperHomeProps {
  bannerAds: BannerAdDto[];
}

const SwipperHome = ({ bannerAds }: SwipperHomeProps) => {
  return (
    <div className="flex">
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {bannerAds.map((banner) => (
          <SwiperSlide key={banner.id} className="h-[400px]">
            <a href={banner.url}>
              <img
                src={banner.image}
                alt=""
                className="h-[400px] w-full object-cover object-center"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SwipperHome;
