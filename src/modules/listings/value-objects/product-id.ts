import { z } from "zod";

export const ProductId = z.string().uuid().brand("ProductId");
export type ProductId = z.infer<typeof ProductId>;
