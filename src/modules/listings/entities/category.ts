import { booleanFromNumber } from "@/modules/shared/zod-schemas/common-schemas";
import { z } from "zod";

export const CategoryId = z.string().uuid().brand("CategoryId");
export type CategoryId = z.infer<typeof CategoryId>;

// Category (isActive comes as 0/1 from API)
export const Category = z.object({
  id: CategoryId,
  name: z.string().max(100),
  image: z.string().max(255),
  isActive: booleanFromNumber,
  parentCategoryId: CategoryId.nullable(),
  createdAt: z.string(),
  deletedAt: z.string().nullable(),
});

export type Category = z.infer<typeof Category>;
