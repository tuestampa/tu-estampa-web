import { okResponse } from "@/modules/shared/dtos/ok-response";
import { ShoppingCartId } from "../value-objects/shopping-cart-id";
import { z } from "zod";

export const createShoppingCartResponseDto = okResponse(ShoppingCartId);
export type CreateShoppingCartResponseDto = z.infer<
  typeof createShoppingCartResponseDto
>;
