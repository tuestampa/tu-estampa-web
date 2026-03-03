import { apiAsset } from "@/modules/shared/util/url";
import { ProductImage } from "../entities/product";
import { ProductRangeDiscount } from "../entities/product-range-discount";

export function getMainImage(images: ProductImage[]): string {
  const main = images.find((i) => i.isMain);
  const path = main?.path ?? images[0]?.path ?? "";
  return apiAsset(path);
}

export function getMaxDiscountPrice(
  price: number,
  discounts: ProductRangeDiscount[],
): number | undefined {
  if (discounts.length === 0) return undefined;
  const maxDiscount = Math.max(...discounts.map((d) => d.discountPercentage));
  return price * (1 - maxDiscount / 100);
}

export function getEffectiveMinQuantity(
  enforceMinQuantityFromDiscount: boolean,
  discounts: ProductRangeDiscount[],
): number {
  if (enforceMinQuantityFromDiscount && discounts.length > 0) {
    return Math.min(...discounts.map((d) => d.minQuantity));
  }
  return 1;
}
