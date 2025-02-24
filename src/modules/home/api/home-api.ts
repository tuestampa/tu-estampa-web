import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { CategoryDto, HomeDataDto } from "../dtos/home.dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";
import remeras2 from "@/assets/remeras_2.png";

const categories: CategoryDto[] = [
  {
    id: "ddbb3bc7-f604-49c9-98df-4fe159fa9587",
    name: "Buzos & Camperas",
    image:
      "https://admin-api.tuestampa.com/categories-ads/79a50224-388a-4877-ae48-5a82c39bb000.webp",
  },
  {
    id: "dc6e4e16-0e7e-4655-b6c5-6fcd56be8cf5",
    name: "Accesorios",
    image:
      "https://admin-api.tuestampa.com/categories-ads/363c3a98-f70a-41ea-8bf0-7701cd7d8dd1.webp",
  },
  {
    id: "e9f02a9b-b151-4f34-b5f1-5fe5c55b6cd7",
    name: "Electro",
    image:
      "https://admin-api.tuestampa.com/categories-ads/c11469fe-3a0b-49ad-8b3f-6def97a6eb5a.webp",
  },
  {
    id: "cfa3ee63-26a0-4786-8909-29298b69cd2a",
    name: "Mochilas",
    image:
      "https://admin-api.tuestampa.com/categories-ads/da4ad96c-5b40-41cc-b695-f2bc5c5a5f7b.webp",
  },
  {
    id: "3341b1b9-5f93-43ff-8a37-67e9a999656d",
    name: "Remeras",
    image: remeras2,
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
    featuredStores: data.data.featuredStores.map((store) => ({
      ...store,
      banner: apiAsset(store.banner),
      logo: apiAsset(store.logo),
    })),
    productDiscounts: data.data.productDiscounts.map((product) => ({
      ...product,
      image: apiAsset(product.image),
    })),
  };
}
