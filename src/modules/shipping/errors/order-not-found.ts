import { OrderId } from "@/modules/orders/value-objects/order-id";
import { z } from "zod";

export const OrderNotFound = z.object({
  _tag: z.literal("src/shipping/errors/OrderNotFound"),
  message: z.string().optional().default("Orden no encontrada"),
  orderId: OrderId.optional(),
});
