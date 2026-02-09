import {
  PrintingTechniqueId,
  ProductId,
  ProductPrintingAreaId,
} from "@/modules/listings/dtos/product-dtos";
import { FIVE_MB_SIZE, FORM_ACCEPTED_IMAGE_TYPES } from "@/modules/shared/lib";
import { z } from "zod";

export const shoppingCartSchema = z.object({
  storeId: z.string().uuid("Ingresa un id válido"),
  productId: ProductId,
  printingTechniqueId: PrintingTechniqueId,
  quantity: z.coerce.number().positive("Ingresa un valor positivo"),
  logo: z
    .instanceof(File, { message: "Ingresa una imagen del producto" })
    .refine((file) => !file || file.size <= FIVE_MB_SIZE, {
      message: "El tamaño máximo es de 5MB",
    })
    .refine((file) => FORM_ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: `Solo se aceptan los formatos ${FORM_ACCEPTED_IMAGE_TYPES.map(
        (type) => "." + type.substring(6),
      ).join(", ")}`,
    }),
  productPrintingAreaId: ProductPrintingAreaId,
  notes: z.string().max(500, "Máximo 500 caracteres").optional(),
});

export type ShoppingCartSchema = z.infer<typeof shoppingCartSchema>;

export const defaultShoppingCartValues = (
  data: Partial<ShoppingCartSchema> = {},
): ShoppingCartSchema =>
  Object.assign(
    {
      productId: "" as ProductId,
      printingTechniqueId: "" as PrintingTechniqueId,
      quantity: 1,
      logo: null as unknown as File,
      productPrintingAreaId: "" as ProductPrintingAreaId,
      notes: "",
      storeId: "",
    } satisfies ShoppingCartSchema,
    data,
  );

export const createShoppingCartSchema = z.object({
  storeId: z.string().uuid("Ingresa un id válido"),
  items: z
    .array(
      z
        .object({
          quantity: z.coerce.number().positive("Ingresa un valor positivo"),
          productId: z.string().uuid("Ingresa un id de producto válido"),
          logo: z
            .instanceof(File, { message: "Ingresa una imagen del producto" })
            .refine((file) => !file || file.size >= FIVE_MB_SIZE, {
              message: "El tamaño máximo es de 5MB",
            })
            .refine((file) => FORM_ACCEPTED_IMAGE_TYPES.includes(file.type), {
              message: `Solo se aceptan los formatos ${FORM_ACCEPTED_IMAGE_TYPES.map(
                (type) => "." + type.substring(6),
              ).join(", ")}`,
            }),
          logoPosition: z
            .string({ invalid_type_error: "Selecciona la posición del logo" })
            .uuid("Selecciona la posición del logo"),
          printingTechniqueId: z
            .string()
            .uuid("Ingresa un id técnica de impresión válida"),
          notes: z.string().max(500, "Máximo 500 caracteres").optional(),
        })
        .and(
          z.discriminatedUnion("type", [
            z.object({
              type: z.literal("simple"),
            }),
            z.object({
              type: z.literal("variable"),
              variantIndex: z.coerce
                .number({
                  invalid_type_error: "Ingresa el número de variante",
                })
                .min(0, "Ingresa el número de variante"),
            }),
          ]),
        ),
    )
    .min(1, "Se requiere al menos un item"),
});

export type CreateShoppingCartSchema = z.infer<typeof createShoppingCartSchema>;
