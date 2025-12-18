export interface BannerAdDto {
  id: string;
  image: string;
  url: string;
}

export interface CategoryDto {
  id: string;
  name: string;
  image: string;
}

export interface FeaturedStoreDto {
  id: string;
  name: string;
  banner: string;
  logo: string;
}

export interface ProductDiscountDto {
  id: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number;
}

export interface WeeklyOffer {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number | null;
}

export interface Combo {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  discountPrice: number | null;
}

export interface HomeDataDto {
  bannerAds: BannerAdDto[];
  categories: CategoryDto[];
  mostSoldProducts: ProductDiscountDto[];
  productDiscounts: ProductDiscountDto[];
  weeklyOffers: WeeklyOffer[];
  combos: Combo[];
}
