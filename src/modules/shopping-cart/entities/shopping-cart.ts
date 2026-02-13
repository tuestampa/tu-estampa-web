import { FullListingProduct } from "@/modules/listings/entities/product";
import { ShoppingCartId } from "@/modules/shopping-cart/value-objects/shopping-cart-id";
import { z } from "zod";
import { ShoppingCartStatus } from "../value-objects/shopping-cart-status";
import { ProductId } from "@/modules/listings/value-objects/product-id";
import {
  ProductPrintingArea,
  ProductPrintingAreaId,
} from "@/modules/listings/entities/product-printing-area";
import { PrintingTechniqueId } from "@/modules/printing-techniques/dtos/printing-technique";
import { ProductPrintingTechniqueConfig } from "@/modules/listings/entities/product-printing-technique-config";
import { ProductVariantId } from "@/modules/listings/value-objects/product-variant-id";

const BaseShoppingCartItem = z.object({
  id: z.string().min(1),
  productId: ProductId,
  quantity: z.number().int().positive(),
  printingTechniqueId: PrintingTechniqueId,
  productPrintingAreaId: ProductPrintingAreaId,
  logoUrl: z.string().url(),
  notes: z.string().nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  product: FullListingProduct,
  printingTechniqueConfig: ProductPrintingTechniqueConfig,
  printingArea: ProductPrintingArea,
});

export const SimpleShoppingCartItem = BaseShoppingCartItem.extend({
  type: z.literal("simple"),
});

export const VariableShoppingCartItem = BaseShoppingCartItem.extend({
  type: z.literal("variable"),
  productVariantId: ProductVariantId,
});

export const ShoppingCartItem = z.discriminatedUnion("type", [
  SimpleShoppingCartItem,
  VariableShoppingCartItem,
]);

export const ShoppingCart = z.object({
  id: ShoppingCartId,
  storeId: z.string().uuid(),
  customerId: z.string().uuid(),
  status: ShoppingCartStatus,
  items: z.array(ShoppingCartItem),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export type ShoppingCartItem = z.infer<typeof ShoppingCartItem>;
export type ShoppingCart = z.infer<typeof ShoppingCart>;
