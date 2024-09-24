import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Button } from "@/modules/shared/components/ui/button";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";
import { slugify } from "@/modules/shared/lib";

SwiperCore.use([Navigation]);

const swiperBreakpoints = {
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

export interface CategorySliderProps {
  categories: CategoryDto[];
}

const CategorySlider = ({ categories }: CategorySliderProps) => {
  return (
    <div className="bg-black w-full text-white p-5 py-16">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-bold text-lg md:text-2xl mb-5">
            Categorías destacadas
          </h2>
          <Button className="bg-white text-black py-2 px-4 text-sm md:text-base">
            Ver Todos
          </Button>
        </div>

        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          breakpoints={swiperBreakpoints}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
        >
          {categories.map((category) => (
            <SwiperSlide
              key={category.id}
              className="bg-white rounded-md overflow-hidden"
            >
              <Link
                to={`/comprar/${slugify(category.name)}/${category.id}`}
                className="block"
              >
                <span className="block px-2 py-1 text-sm md:text-lg text-black border-b">
                  {category.name}
                </span>
                <div>
                  <img
                    src={category.image}
                    alt={category.name}
                    className="aspect-[3/4] object-cover"
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default CategorySlider;
