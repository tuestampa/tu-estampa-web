"use client";

import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { useRef } from "react";
import SwiperPrevButton from "@/modules/shared/components/ui/swiper-prev-button";
import SwiperNextButton from "@/modules/shared/components/ui/swiper-next-button";
import remeras from "@/assets/list-categories/remeras.webp";
import buzos from "@/assets/list-categories/buzos.webp";
import gorras from "@/assets/list-categories/gorras.webp";
import cuadernos from "@/assets/list-categories/cuadernos.webp";
import lapiceras from "@/assets/list-categories/lapiceras.webp";
import mate from "@/assets/list-categories/mate.webp";
import { makeEncodedStrictCriteria } from "@/modules/shared/util/criteria";

const categories = [
  {
    id: "3341b1b9-5f93-43ff-8a37-67e9a999656d",
    name: "Remeras",
    image: remeras,
    slug: "remeras",
  },
  {
    id: "ddbb3bc7-f604-49c9-98df-4fe159fa9587",
    name: "Buzos",
    image: buzos,
    slug: "buzos",
  },
  {
    id: "c5fb7c45-cc8c-4f28-bfb3-452f61e5ad40",
    name: "Gorras",
    image: gorras,
    slug: "gorras",
  },
  {
    id: "79e64700-dcd5-40f1-a8bf-c5bd52cb9a49",
    name: "Cuadernos",
    image: cuadernos,
    slug: "cuadernos",
  },
  {
    id: "5ad629fe-e00d-4beb-abc9-89e13b31fc05",
    name: "Lapiceras",
    image: lapiceras,
    slug: "lapiceras",
  },
  {
    id: "7e8ec3bd-eb8d-48b6-aa2d-c7af7f9b0095",
    name: "Mate",
    image: mate,
    slug: "mate",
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
  const swiperRef = useRef<SwiperType>();

  return (
    <div className="container mx-auto">
      <div className="relative">
        <Swiper
          spaceBetween={20}
          slidesPerView={2}
          modules={[Navigation]}
          breakpoints={swiperBreakpoints}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <Link
                to={`/comprar/${
                  category.slug
                }?criteria=${makeEncodedStrictCriteria({
                  filters: [
                    { field: "category.id", operator: "=", value: category.id },
                  ],
                })}`}
                state={{ categoryName: category.name }}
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

export default CategoryList;
