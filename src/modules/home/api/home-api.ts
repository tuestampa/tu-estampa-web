import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { HomeDataDto } from "../dtos/home.dtos";
import axios from "@/modules/shared/components/axios";
import { apiAsset } from "@/modules/shared/util/url";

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
    categories: data.data.categories.map((category) => ({
      ...category,
      image: apiAsset(category.image),
    })),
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
