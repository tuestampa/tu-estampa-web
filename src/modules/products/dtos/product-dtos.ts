export interface ListingProductDto {
  id: string;
  image: string;
  name: string;
  categories: { id: string; name: string }[];
  price: number;
  discountPrice?: number;
  isFavorite: boolean;
  material: { id: string; name: string };
  createdAt: Date;
}
