import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import FeaturedStoreAd from "./featured-store-card";
import { FeaturedStoreDto } from "../dtos/home.dtos";

SwiperCore.use([Navigation]);

const swiperBreakpoints = {
  160: {
    slidesPerView: 1,
    spaceBetween: 5,
  },
  320: {
    slidesPerView: 1,
    spaceBetween: 10,
  },
  640: {
    slidesPerView: 1,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 2,
    spaceBetween: 30,
  },
  1024: {
    slidesPerView: 3,
    spaceBetween: 40,
  },
  1280: {
    slidesPerView: 4,
    spaceBetween: 50,
  },
};

export interface FeaturedStoresSliderProps {
  stores: FeaturedStoreDto[];
}

const FeaturedStoresSlider = ({ stores }: FeaturedStoresSliderProps) => {
  return (
    <div className="w-full h-full text-white py-5 mb-10 relative">
      <Swiper
        spaceBetween={20}
        slidesPerView={4}
        breakpoints={swiperBreakpoints}
        navigation={true}
        modules={[Navigation]}
        className="py-6"
      >
        {stores.map((store) => (
          <SwiperSlide key={store.id}>
            <FeaturedStoreAd store={store} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeaturedStoresSlider;
