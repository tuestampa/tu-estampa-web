import {
  booleanFromNumber,
  jsonArray,
  numberFromString,
} from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";
import { Attribute } from "./attribute";
import { Category } from "./category";
import { ProductPrintingArea } from "./product-printing-area";
import { ProductRangeDiscount } from "./product-range-discount";
import { ProductVariant } from "./product-variant";
import { ProductPrintingTechniqueConfig } from "@/modules/listings/entities/product-printing-technique-config";
import { ProductId } from "@/modules/listings/value-objects/product-id";

const ProductSource = z.enum(["internal", "zecat"]);
const ProductReference = z.string();

// Product Image
export const ProductImage = z.object({
  isMain: z.boolean(),
  path: z.string().min(1),
});

export type ProductImage = z.infer<typeof ProductImage>;

// Product Dimensions
export const ProductDimensions = z.object({
  widthInCentimeters: z.number().int().nonnegative(),
  heightInCentimeters: z.number().int().nonnegative(),
  lengthInCentimeters: z.number().int().nonnegative(),
});

export type ProductDimensions = z.infer<typeof ProductDimensions>;

// Base Full Product (shared properties)
// Note: price comes as string, images comes as JSON string
const BaseFullProduct = z.object({
  id: ProductId,
  name: z.string().min(1),
  reference: ProductReference,
  description: z.string(),
  price: numberFromString,
  weightInGrams: z.number().int(),
  images: jsonArray(ProductImage),
  dimensions: ProductDimensions,
  source: ProductSource,
  printingTechniqueConfigs: z.array(ProductPrintingTechniqueConfig),
  categories: z.array(Category),
  discounts: z.array(ProductRangeDiscount),
  printingAreas: z.array(ProductPrintingArea),
  storeId: z.string(),
  createdAt: z.string(),
  enforceMinQuantityFromDiscount: booleanFromNumber,
});

// Full Simple Product
export const FullSimpleProduct = BaseFullProduct.extend({
  type: z.literal("simple"),
  stock: z.number().int(),
});

export type FullSimpleProduct = z.infer<typeof FullSimpleProduct>;

// Full Variable Product
export const FullVariableProduct = BaseFullProduct.extend({
  type: z.literal("variable"),
  variants: z.array(ProductVariant),
  attributes: z.array(Attribute),
});

export type FullVariableProduct = z.infer<typeof FullVariableProduct>;

// Full Listing Product (union of simple and variable)
export const FullListingProduct = z.discriminatedUnion("type", [
  FullSimpleProduct,
  FullVariableProduct,
]);

export type FullListingProduct = z.infer<typeof FullListingProduct>;
