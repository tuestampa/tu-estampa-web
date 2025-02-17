import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { ProductDiscountDto } from "../dtos/home.dtos";
import ProductCard from "@/modules/products/components/ui/product-card-v2";
import { useRef } from "react";
import SwiperPrevButton from "@/modules/shared/components/ui/swiper-prev-button";
import SwiperNextButton from "@/modules/shared/components/ui/swiper-next-button";
import { useMediaQuery } from "@/modules/shared/hooks/use-media-query";

const swiperBreakpoints = {
  320: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 3,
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
  const swiperRef = useRef<SwiperType>();
  const matches320px = useMediaQuery("(min-width: 320px)");
  const matches768px = useMediaQuery("(min-width: 768px)");
  const matches1280px = useMediaQuery("(min-width: 1280px)");

  let showNavigation = true;

  switch (true) {
    case matches1280px:
      showNavigation =
        productDiscounts.length > swiperBreakpoints[1280].slidesPerView;
      break;
    case matches768px:
      showNavigation =
        productDiscounts.length > swiperBreakpoints[768].slidesPerView;
      break;
    case matches320px:
      showNavigation =
        productDiscounts.length > swiperBreakpoints[320].slidesPerView;
      break;
    default:
      showNavigation = true;
  }

  return (
    <div className="w-full">
      <div className="relative">
        <Swiper
          breakpoints={swiperBreakpoints}
          modules={[Navigation]}
          className="py-3"
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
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
        {showNavigation && (
          <>
            <SwiperPrevButton onClick={() => swiperRef.current?.slidePrev()} />
            <SwiperNextButton onClick={() => swiperRef.current?.slideNext()} />
          </>
        )}
      </div>
    </div>
  );
};

export default HotOffersSlider;
