"use client";

import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { AiOutlineHome } from "react-icons/ai";
import { MdOutlineComputer } from "react-icons/md";
import { PiPencilSimpleLine } from "react-icons/pi";
import { BiCoffeeTogo, BiSolidTShirt } from "react-icons/bi";

const categories = [
  {
    id: 1,
    name: "Indumentaria",
    icon: BiSolidTShirt,
    slug: "indumentaria",
  },
  {
    id: 2,
    name: "Accesorios",
    icon: HiOutlineShoppingBag,
    slug: "accesorios",
  },
  {
    id: 3,
    name: "Deco hogar",
    icon: AiOutlineHome,
    slug: "deco-hogar",
  },
  {
    id: 4,
    name: "Electrónica",
    icon: MdOutlineComputer,
    slug: "electronica",
  },
  {
    id: 5,
    name: "Escolares",
    icon: PiPencilSimpleLine,
    slug: "escolares",
  },
  {
    id: 6,
    name: "Tazas y mugs",
    icon: BiCoffeeTogo,
    slug: "tazas-y-mugs",
  },
];

const swiperBreakpoints = {
  320: {
    slidesPerView: 2,
    spaceBetween: 10,
  },
  640: {
    slidesPerView: 3,
    spaceBetween: 15,
  },
  768: {
    slidesPerView: 4,
    spaceBetween: 20,
  },
  1024: {
    slidesPerView: 6,
    spaceBetween: 20,
  },
};

const CategoryList = () => {
  return (
    <div className="w-full p-4">
      <div className="container mx-auto">
        <Swiper
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={swiperBreakpoints}
          className="mySwiper"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <Link
                to={`/categoria/${category.slug}`}
                className="block text-center"
              >
                <div className="bg-white rounded-lg p-4 shadow-md mb-4">
                  <span className="block text-sm mb-2">{category.name}</span>
                  <div className="bg-main rounded-lg p-6 aspect-square flex items-center justify-center">
                    <category.icon className="w-12 h-12 text-white" />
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

export default CategoryList;
