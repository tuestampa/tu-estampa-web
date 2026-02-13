import { ProductId } from "@/modules/listings/value-objects/product-id";
import { ProductPrintingAreaId } from "@/modules/listings/entities/product-printing-area";
import { PrintingTechniqueId } from "@/modules/printing-techniques/dtos/printing-technique";
import { z } from "zod";

const baseShoppingCartItemSchema = z.object({
  productId: ProductId,
  quantity: z.coerce.number().positive("Ingresa un valor positivo"),
  printingTechniqueId: PrintingTechniqueId,
  productPrintingAreaId: ProductPrintingAreaId,
  logoUrl: z.string().url("Ingresa una URL válida"),
  notes: z.string().max(500, "Máximo 500 caracteres").nullable(),
});

const simpleShoppingCartItemSchema = baseShoppingCartItemSchema.extend({
  type: z.literal("simple"),
});

const variableShoppingCartItemSchema = baseShoppingCartItemSchema.extend({
  type: z.literal("variable"),
  productVariantId: z.coerce
    .number({ invalid_type_error: "Ingresa el número de variante" })
    .min(1, "Ingresa el número de variante"),
});

export const createShoppingCartItemSchema = z.discriminatedUnion("type", [
  simpleShoppingCartItemSchema,
  variableShoppingCartItemSchema,
]);

export type CreateShoppingCartItemSchema = z.infer<
  typeof createShoppingCartItemSchema
>;

export const defaultCreateShoppingCartItemValues = (
  data: Partial<CreateShoppingCartItemSchema> = {},
): CreateShoppingCartItemSchema =>
  Object.assign(
    {
      productId: "" as ProductId,
      quantity: 1,
      printingTechniqueId: "" as PrintingTechniqueId,
      productPrintingAreaId: "" as ProductPrintingAreaId,
      logoUrl: "",
      notes: null,
      type: "simple",
    } satisfies CreateShoppingCartItemSchema,
    data,
  );

// Partial schema for product details page (no logoUrl, notes, productPrintingAreaId)
const basePartialItemSchema = baseShoppingCartItemSchema.omit({
  logoUrl: true,
  notes: true,
  productPrintingAreaId: true,
});

const simplePartialItemSchema = basePartialItemSchema.extend({
  type: z.literal("simple"),
});

const variablePartialItemSchema = basePartialItemSchema.extend({
  type: z.literal("variable"),
  productVariantId: z.coerce
    .number({ invalid_type_error: "Ingresa el número de variante" })
    .min(1, "Ingresa el número de variante"),
});

export const partialShoppingCartItemSchema = z.discriminatedUnion("type", [
  simplePartialItemSchema,
  variablePartialItemSchema,
]);

export type PartialShoppingCartItemSchema = z.infer<
  typeof partialShoppingCartItemSchema
>;

export const defaultPartialShoppingCartItemValues = (
  data: Partial<PartialShoppingCartItemSchema> = {},
): PartialShoppingCartItemSchema =>
  Object.assign(
    {
      productId: "" as ProductId,
      quantity: 1,
      printingTechniqueId: "" as PrintingTechniqueId,
      type: "simple",
    } satisfies PartialShoppingCartItemSchema,
    data,
  );

export const createShoppingCartSchema = z.object({
  storeId: z.string().uuid("Ingresa un id válido"),
  items: z
    .array(createShoppingCartItemSchema)
    .min(1, "Se requiere al menos un item"),
});

export type CreateShoppingCartSchema = z.infer<typeof createShoppingCartSchema>;

export const defaultCreateShoppingCartValues = (
  data: Partial<CreateShoppingCartSchema> = {},
): CreateShoppingCartSchema =>
  Object.assign(
    {
      storeId: "",
      items: [],
    } satisfies CreateShoppingCartSchema,
    data,
  );
