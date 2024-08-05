export interface ListingProductDto {
  id: string;
  name: string;
  image: string;
  categories: { id: string; name: string }[];
  price: number;
  discountPrice?: number;
  isFavorite: boolean;
  material: { id: string; name: string };
  createdAt: Date;
}

export interface Attribute {
  id: string;
  name: string;
  type: "label" | "color";
  options: {
    id: string;
    value: string;
    name: string;
  }[];
}
export interface FixedDiscount {
  readonly type: "fixed";
  price: number;
}

export interface QuantityDiscount {
  readonly type: "quantity";
  thresholds: { quantity: number; price: number }[];
}

export type Discount = FixedDiscount | QuantityDiscount;

export type ProductDetail = {
  id: string;
  name: string;
  images: string[];
  description: string;
  price: number;
  isFavorite: boolean;
  categories: { id: string; name: string }[];
  // store: { id: string; name: string; logo: string };
  discount: Discount | null;
} & (
  | {
      readonly type: "simple";
      stock: number;
    }
  | {
      readonly type: "variable";
      attributes: Attribute[];
      variants: {
        stock: number;
        attributesCombination: {
          attributeId: string;
          value: string;
          name: string;
        }[];
      }[];
    }
);

export interface LogoPosition {
  id: string;
  name: string;
}
