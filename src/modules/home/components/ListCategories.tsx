"use client";

import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import remeras from "/src/assets/REMERAS.jpg";
import buzos from "/src/assets/BUZOS.jpg";
import gorras from "/src/assets/GORRAS.jpg";
import cuadernos from "/src/assets/CUADERNOS.jpg";
import lapiceras from "/src/assets/LAPICERAS.jpg";
import tazas from "/src/assets/TAZAS.jpg";
import mochilas from "/src/assets/MOCHILAS.jpg";
import paraguas from "/src/assets/PARAGUAS.jpg";

const categories = [
  {
    id: 1,
    name: "Remeras",
    image: remeras,
    slug: "remeras",
  },
  {
    id: 2,
    name: "Buzos",
    image: buzos,
    slug: "buzos",
  },
  {
    id: 3,
    name: "Gorras",
    image: gorras,
    slug: "gorras",
  },
  {
    id: 4,
    name: "Cuadernos",
    image: cuadernos,
    slug: "cuadernos",
  },
  {
    id: 5,
    name: "Lapiceras",
    image: lapiceras,
    slug: "lapiceras",
  },
  {
    id: 6,
    name: "Tazas",
    image: tazas,
    slug: "tazas",
  },
  {
    id: 7,
    name: "Mochilas",
    image: mochilas,
    slug: "mochilas",
  },
  {
    id: 8,
    name: "Paraguas",
    image: paraguas,
    slug: "paraguas",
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
                <div className="bg-white rounded-lg p-4 shadow-md mb-4 hover:shadow-lg transition-shadow">
                  <div className="relative overflow-hidden rounded-lg mb-3 aspect-square">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="block text-sm font-medium text-gray-800">
                    {category.name}
                  </span>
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
