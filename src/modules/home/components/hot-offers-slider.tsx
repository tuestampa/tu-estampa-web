import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { ProductDiscountDto } from "../dtos/home.dtos";
import ProductCard from "@/modules/products/components/ui/product-card-v2";

SwiperCore.use([Navigation]);

const swiperBreakpoints = {
  160: {
    slidesPerView: 1,
    spaceBetween: 5,
  },
  320: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  640: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  1024: {
    slidesPerView: 3,
    spaceBetween: 30,
  },
  1280: {
    slidesPerView: 4,
    spaceBetween: 30,
  },
};

export interface HotOffersSliderProps {
  productDiscounts: ProductDiscountDto[];
}

const HotOffersSlider = ({ productDiscounts }: HotOffersSliderProps) => {
  return (
    <div className="w-full">
      <Swiper
        spaceBetween={10}
        slidesPerView={1}
        breakpoints={swiperBreakpoints}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        {productDiscounts.map((product) => (
          <SwiperSlide key={product.id} className="h-full">
            <ProductCard key={product.id} to={`/producto/${product.id}`}>
              <ProductCard.Image image={product.image} alt={product.name} />
              <ProductCard.Content>
                <ProductCard.Name>{product.name}</ProductCard.Name>
                <ProductCard.Price
                  price={product.price}
                  discountPrice={product.discountPrice}
                />
              </ProductCard.Content>
            </ProductCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HotOffersSlider;
