import { z } from "zod";

export const shoppingCartDto = z.object({
  id: z.string(),
  orderNumber: z.string(),
  subTotal: z.number(),
  total: z.number(),
  createdAt: z.string(),
  items: z.array(
    z.object({
      itemNumber: z.number(),
      quantity: z.number(),
      productId: z.string(),
      productName: z.string(),
      productImage: z.string(),
      productPrice: z.number(),
      logo: z.string(),
      manufacturingDays: z.number(),
      variantAttributes: z.array(
        z.object({
          attributeId: z.string(),
          attributeName: z.string(),
          attributeType: z.enum(["label", "color"]),
          optionName: z.string(),
          optionValue: z.string(),
        })
      ),
      printingTechnique: z.object({
        id: z.string(),
        name: z.string(),
      }),
      logoPosition: z.object({
        id: z.string(),
        name: z.string(),
      }),
      notes: z.string().nullable(),
    })
  ),
  store: z.object({
    id: z.string(),
    logo: z.string(),
    name: z.string(),
    address: z.object({
      lineOne: z.string(),
      lineTwo: z.string().nullable(),
      city: z.object({
        id: z.string(),
        name: z.string(),
      }),
      postalCode: z.string(),
    }),
  }),
});
export type ShoppingCartDto = z.infer<typeof shoppingCartDto>;
