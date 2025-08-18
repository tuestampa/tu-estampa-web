import { FORM_ACCEPTED_IMAGE_TYPES, THREE_MB_SIZE } from "@/modules/shared/lib";
import { z } from "zod";

export const shoppingCartSchema = z.object({
  product: z
    .object({
      id: z
        .string({ invalid_type_error: "Ingresa un id válido" })
        .uuid("Ingresa un id válido"),
      name: z.string().min(1, "El nombre es requerido"),
      image: z.string().min(1, "La imagen es requerida"),
      price: z.number({ invalid_type_error: "Ingresa el precio" }),
      discountPrice: z
        .number({ invalid_type_error: "Ingresa el precio" })
        .nullable()
        .default(null),
      manufacturingDays: z.coerce
        .number({
          invalid_type_error: "Ingresa una cantidad de dias válida",
        })
        .min(1, "Los días de fabricación deben ser mayor a cero"),
    })
    .and(
      z.discriminatedUnion("type", [
        z.object({
          type: z.literal("simple"),
          stock: z
            .number({
              invalid_type_error: "Ingresa un stock válido",
            })
            .min(0, "Ingresa un stock válido"),
        }),
        z.object({
          type: z.literal("variable"),
          variant: z.object({
            index: z
              .number({
                invalid_type_error: "Ingresa el número de variante",
              })
              .min(0, "Ingresa el número de variante"),
            stock: z
              .number({
                invalid_type_error: "Ingresa un stock válido",
              })
              .min(0, "Ingresa un stock válido"),
            attributesCombination: z
              .array(
                z.object({
                  attributeId: z
                    .string({
                      invalid_type_error: "Ingresa un id de atributo válido",
                    })
                    .uuid("Ingresa un id de atributo válido"),
                  attributeType: z.enum(["label", "color"]),
                  attributeName: z
                    .string()
                    .min(1, "Ingreas el nombre del atributo"),
                  id: z
                    .string({ invalid_type_error: "Ingresa un id válido" })
                    .uuid(),
                  value: z
                    .string({ invalid_type_error: "Ingresa un valor válido" })
                    .min(1, "Ingresa un valor válido"),
                  name: z
                    .string({ invalid_type_error: "Ingresa un nombre válido" })
                    .min(1, "Ingresa un nombre válido"),
                })
              )
              .min(1, "Ingresa al menos un atributo"),
          }),
          options: z.map(
            z.string(),
            z.object({
              id: z
                .string({ invalid_type_error: "Ingresa un id válido" })
                .uuid(),
              value: z
                .string({ invalid_type_error: "Ingresa un valor válido" })
                .min(1, "Ingresa un valor válido"),
              name: z
                .string({ invalid_type_error: "Ingresa un nombre válido" })
                .min(1, "Ingresa un nombre válido"),
              attributeId: z
                .string({
                  invalid_type_error: "Ingresa un id de atributo válido",
                })
                .uuid("Ingresa un id de atributo válido"),
              attributeType: z.enum(["label", "color"]),
              attributeName: z
                .string()
                .min(1, "Ingreas el nombre del atributo"),
            })
          ),
        }),
      ])
    ),
  quantity: z
    .number({ invalid_type_error: "Ingresa la cantidad" })
    .min(0, "Ingresa la cantidad"),
  printingTechnique: z
    .string()
    .uuid({ message: "Selecciona una técnica de impresión" }),
  customization: z.object({
    logo: z
      .instanceof(File, { message: "Ingresa una imagen del producto" })
      .refine((file) => !file || file.size <= THREE_MB_SIZE, {
        message: "El tamaño máximo es de 3MB",
        path: ["image"],
      })
      .refine((file) => FORM_ACCEPTED_IMAGE_TYPES.includes(file.type), {
        message: `Solo se aceptan los formatos ${FORM_ACCEPTED_IMAGE_TYPES.map(
          (type) => "." + type.substring(6)
        ).join(", ")}`,
      }),
    logoPosition: z
      .string({ invalid_type_error: "Selecciona la posición del logo" })
      .uuid("Selecciona la posición del logo"),
    notes: z.string().max(500, "Máximo 500 caracteres").optional(),
  }),
  shippingCost: z.number().min(0, "Ingresa el costo de envio"),
  storeId: z.string().uuid("Ingresa un id válido"),
});

export type ShoppingCartSchema = z.infer<typeof shoppingCartSchema>;

export const defaultShoppingCartValues = (
  data: Partial<ShoppingCartSchema> = {}
): ShoppingCartSchema =>
  Object.assign(
    {
      product: {
        id: "",
        name: "",
        image: "",
        price: 0,
        discountPrice: 0,
        type: "simple",
        stock: 0,
        manufacturingDays: 0,
      },
      quantity: 1,
      printingTechnique: "",
      customization: { logo: null as unknown as File, logoPosition: "" },
      shippingCost: 0,
      storeId: "",
    } satisfies ShoppingCartSchema,
    data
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
            .refine((file) => !file || file.size <= THREE_MB_SIZE, {
              message: "El tamaño máximo es de 3MB",
              path: ["image"],
            })
            .refine((file) => FORM_ACCEPTED_IMAGE_TYPES.includes(file.type), {
              message: `Solo se aceptan los formatos ${FORM_ACCEPTED_IMAGE_TYPES.map(
                (type) => "." + type.substring(6)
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
          ])
        )
    )
    .min(1, "Se requiere al menos un item"),
});

export type CreateShoppingCartSchema = z.infer<typeof createShoppingCartSchema>;
