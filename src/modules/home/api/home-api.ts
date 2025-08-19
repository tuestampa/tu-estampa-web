import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { CategoryDto, HomeDataDto } from "../dtos/home.dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import mochilasAndBolsos from "@/assets/category-grid/mochilas_y_bolsos.webp";
import tasasAndMugs from "@/assets/category-grid/tazas_y_mugs.webp";
import electroAndTech from "@/assets/category-grid/electro_y_tech.webp";
import gorras from "@/assets/category-grid/gorras.webp";
import remeras from "@/assets/category-grid/remeras.webp";

const categories: CategoryDto[] = [
  {
    id: "1e3776c4-fa0b-415a-bb63-3496b5de463b",
    name: "Mochilas & Bolsos",
    image: mochilasAndBolsos,
  },
  {
    id: "2d1185a1-707a-463e-b8b3-a9697f118f29",
    name: "Tasas & Mugs",
    image: tasasAndMugs,
  },
  {
    id: "e9f02a9b-b151-4f34-b5f1-5fe5c55b6cd7",
    name: "Electro & Tech",
    image: electroAndTech,
  },
  {
    id: "c5fb7c45-cc8c-4f28-bfb3-452f61e5ad40",
    name: "Gorras",
    image: gorras,
  },
  {
    id: "3341b1b9-5f93-43ff-8a37-67e9a999656d",
    name: "Remeras",
    image: remeras,
  },
];

export async function getHomeData(): Promise<HomeDataDto> {
  const { data } = await axios.get<OkResponse<HomeDataDto>>(
    "/v1/listings/home"
  );

  return {
    ...data.data,
    bannerAds: data.data.bannerAds.map((banner) => ({
      ...banner,
      image: apiAsset(banner.image),
    })),
    categories,
    productDiscounts: data.data.productDiscounts.map((product) => ({
      ...product,
      image: apiAsset(product.image),
    })),
    mostSoldProducts: data.data.mostSoldProducts.map((product) => ({
      ...product,
      image: apiAsset(product.image),
    })),
    weeklyOffers: data.data.weeklyOffers.map((offer) => ({
      ...offer,
      image: apiAsset(offer.image),
    })),
    combos: data.data.combos.map((combo) => ({
      ...combo,
      image: apiAsset(combo.image),
    })),
  };
}
