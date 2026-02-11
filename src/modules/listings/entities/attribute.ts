import { booleanFromNumber } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";

export const AttributeId = z.string().uuid().brand("AttributeId");
export type AttributeId = z.infer<typeof AttributeId>;

// Attribute (isActive comes as 0/1 from API)
export const Attribute = z.object({
  id: AttributeId,
  name: z.string().min(1).max(100),
  type: z.enum(["label", "color"]),
  isActive: booleanFromNumber,
  storeId: z.string().nullable(),
  createdAt: z.string(),
  deletedAt: z.string().nullable(),
});

export type Attribute = z.infer<typeof Attribute>;

export const AttributeOptionWithAttribute = z.object({
  id: z.string(),
  name: z.string(),
  value: z.string(),
  isActive: booleanFromNumber,
  attributeId: AttributeId,
  attributeName: Attribute.shape.name,
  attributeType: Attribute.shape.type,
});

export type AttributeOptionWithAttribute = z.infer<
  typeof AttributeOptionWithAttribute
>;
