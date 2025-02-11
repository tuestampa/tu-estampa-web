"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { CategoryDto } from "../dtos/home.dtos";
import { Link } from "react-router-dom";
import { slugify } from "@/modules/shared/lib";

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
  return (
    <div className="w-full p-5 py-16">
      <div className="container mx-auto">
        <Swiper
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={swiperBreakpoints}
          className="mySwiper"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <Link
                to={`/comprar/${slugify(category.name)}/${category.id}`}
                className="block"
              >
                <div className="rounded-lg overflow-hidden">
                  <div className="bg-main text-white p-4 text-center text-lg">
                    CATEGORÍA
                  </div>
                  <div className="border-2 border-main p-2">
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
      </div>
    </div>
  );
};

export default Category;
