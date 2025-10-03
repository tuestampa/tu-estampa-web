import { Filter } from "@/modules/shared/util/criteria";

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

export interface AttributeOption {
  id: string;
  value: string;
  name: string;
  attributeId: string;
  attributeName: string;
  attributeType: "label" | "color";
}

export interface Attribute {
  id: string;
  name: string;
  type: "label" | "color";
  options: AttributeOption[];
}

export interface Variant {
  stock: number;
  attributesCombination: {
    id: string;
    attributeId: string;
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
  prices: {
    quantity: number;
    manufacturingDays: number;
    price: number;
  }[];
  basePrice: {
    quantity: number;
    manufacturingDays: number;
    price: number;
  };
  isFavorite: boolean;
  categories: { id: string; name: string }[];
  printingTechniques: {
    id: string;
    name: string;
    description: string | null;
  }[];
  logoPositions: {
    id: string;
    name: string;
  }[];
  discount: Discount | null;
  store: {
    id: string;
    name: string;
    logo: string;
  };
} & (
  | {
      readonly type: "simple";
      stock: number;
    }
  | {
      readonly type: "variable";
      attributes: Attribute[];
      variants: Variant[];
    }
);

export interface LogoPosition {
  id: string;
  name: string;
}

export type PrintingTechnique = "sublimation" | "dgt";

export type ProductFilterOption = Filter & { label: string };

export interface ProductFilter {
  label: string;
  options: (Filter & { label: string })[];
}
