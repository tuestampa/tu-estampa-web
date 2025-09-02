"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";
import { slugify } from "@/modules/shared/lib";
import { Navigation } from "swiper/modules";
import SwiperPrevButton from "@/modules/shared/components/ui/swiper-prev-button";
import SwiperNextButton from "@/modules/shared/components/ui/swiper-next-button";
import { useRef } from "react";
import { makeEncodedStrictCriteria } from "@/modules/shared/util/criteria";

const swiperBreakpoints = {
  160: {
    slidesPerView: 1,
    spaceBetween: 5,
  },
  320: {
    slidesPerView: 2,
    spaceBetween: 20,
  },
  768: {
    slidesPerView: 2,
    spaceBetween: 30,
  },
  1024: {
    slidesPerView: 3,
    spaceBetween: 30,
  },
};

export interface CategoryProps {
  categories: CategoryDto[];
}

const Category = ({ categories }: CategoryProps) => {
  const swiperRef = useRef<SwiperType>();

  return (
    <div className="container mx-auto">
      <div className="relative">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          modules={[Navigation]}
          breakpoints={swiperBreakpoints}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <Link
                to={`/comprar/${slugify(
                  category.name
                )}?criteria=${makeEncodedStrictCriteria({
                  filters: [
                    { field: "category.id", operator: "=", value: category.id },
                  ],
                })}`}
                state={{ categoryName: category.name }}
                className="block"
              >
                <div className="rounded-lg overflow-hidden">
                  <div className="bg-main text-white p-2 md:p-4 text-center tex-lg md:text-2xl">
                    {category.name}
                  </div>
                  <div className="border-[8px] md:border-[12px] border-t-0 border-main">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
        <SwiperPrevButton
          className="lg:hidden"
          onClick={() => swiperRef.current?.slidePrev()}
        />
        <SwiperNextButton
          className="lg:hidden"
          onClick={() => swiperRef.current?.slideNext()}
        />
      </div>
    </div>
  );
};

export default Category;
