import { z } from "zod";

// Helper: Parse JSON string to array
const jsonArray = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z
    .string()
    .transform((val, ctx) => {
      try {
        return JSON.parse(val) as unknown;
      } catch {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid JSON string",
        });
        return z.NEVER;
      }
    })
    .pipe(z.array(itemSchema));

// Helper: Convert number (0/1) to boolean
const booleanFromNumber = z
  .union([z.boolean(), z.number()])
  .transform((val) => (typeof val === "boolean" ? val : val === 1));

// Helper: Convert string to number
const numberFromString = z
  .union([z.string(), z.number()])
  .transform((val) => (typeof val === "number" ? val : parseFloat(val)));

// Branded types as string UUIDs
export const ProductId = z.string().uuid().brand("ProductId");
export type ProductId = z.infer<typeof ProductId>;
const ProductPrintingAreaId = z.string().uuid().brand("ProductPrintingAreaId");
const ProductRangeDiscountId = z
  .string()
  .uuid()
  .brand("ProductRangeDiscountId");
const AttributeId = z.string().uuid().brand("AttributeId");
const CategoryId = z.string().uuid().brand("CategoryId");
const PrintingTechniqueId = z.string().uuid().brand("PrintingTechniqueId");

const ProductSource = z.enum(["internal", "zecat"]);
const ProductReference = z.string();

// Product Image
const ProductImage = z.object({
  isMain: z.boolean(),
  path: z.string().min(1),
});

// Product Dimensions
const ProductDimensions = z.object({
  widthInCentimeters: z.number().int().nonnegative(),
  heightInCentimeters: z.number().int().nonnegative(),
  lengthInCentimeters: z.number().int().nonnegative(),
});

// PrintingTechnique (with additional fields from API)
const PrintingTechnique = z.object({
  id: PrintingTechniqueId,
  name: z.string().min(1),
  description: z.string().nullable(),
  setupPrice: numberFromString,
  unitPrice: numberFromString,
  baseTime: z.number(),
  occupation: z.number(),
  dayFactor: z.number(),
  minUnitsForPrinting: z.number(),
});

export type PrintingTechnique = z.infer<typeof PrintingTechnique>;

// Category (isActive comes as 0/1 from API)
const Category = z.object({
  id: CategoryId,
  name: z.string().max(100),
  image: z.string().max(255),
  isActive: booleanFromNumber,
  parentCategoryId: CategoryId.nullable(),
  createdAt: z.string(),
  deletedAt: z.string().nullable(),
});

// ProductRangeDiscount (discountPercentage comes as string)
const ProductRangeDiscount = z.object({
  id: ProductRangeDiscountId,
  minQuantity: z.number().int().positive(),
  discountPercentage: numberFromString,
  productId: ProductId,
});

// ProductPrintingArea (widths/heights come as strings, printingTechniqueIds as JSON string)
const ProductPrintingArea = z.object({
  id: ProductPrintingAreaId,
  name: z.string().min(1),
  widthInCentimeters: numberFromString,
  heightInCentimeters: numberFromString,
  imageUrl: z.string(),
  productId: ProductId,
  printingTechniqueIds: jsonArray(PrintingTechniqueId),
  createdAt: z.string(),
  updatedAt: z.string(),
});

// Attribute (isActive comes as 0/1 from API)
const Attribute = z.object({
  id: AttributeId,
  name: z.string().min(1).max(100),
  type: z.enum(["label", "color"]),
  isActive: booleanFromNumber,
  storeId: z.string().nullable(),
  createdAt: z.string(),
  deletedAt: z.string().nullable(),
});

// Variant Attribute Combination
const VariantAttributeCombination = z.object({
  id: z.string(),
  name: z.string(),
  value: z.string(),
  attributeId: AttributeId,
});

// ProductVariant (attributesCombination comes as JSON string, isActive as 0/1)
const ProductVariant = z.object({
  id: z.number().int(),
  stock: z.number().int(),
  attributesCombination: jsonArray(VariantAttributeCombination),
  isActive: booleanFromNumber,
  externalId: z.string().nullable(),
});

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
  printingTechniques: z.array(PrintingTechnique),
  categories: z.array(Category),
  discounts: z.array(ProductRangeDiscount),
  printingAreas: z.array(ProductPrintingArea),
  storeId: z.string(),
  createdAt: z.string(),
});

// Full Simple Product
const FullSimpleProduct = BaseFullProduct.extend({
  type: z.literal("simple"),
  stock: z.number().int(),
});

// Full Variable Product
const FullVariableProduct = BaseFullProduct.extend({
  type: z.literal("variable"),
  variants: z.array(ProductVariant),
  attributes: z.array(Attribute),
});

// Full Listing Product (union of simple and variable)
export const FullListingProduct = z.discriminatedUnion("type", [
  FullSimpleProduct,
  FullVariableProduct,
]);

export type FullListingProduct = z.infer<typeof FullListingProduct>;

// Export sub-schemas for reuse
export {
  ProductImage,
  ProductDimensions,
  PrintingTechnique,
  Category,
  ProductRangeDiscount,
  ProductPrintingArea,
  Attribute,
  ProductVariant,
  FullSimpleProduct,
  FullVariableProduct,
};
