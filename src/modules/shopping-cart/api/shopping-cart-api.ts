import axios from "@/modules/shared/components/axios";
import { OkResponse } from "@/modules/shared/dtos/ok-response";
import { CreateShoppingCartSchema } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";

export async function createShippingCart(data: CreateShoppingCartSchema) {
  const formData = new FormData();

  formData.set("storeId", data.storeId);
  for (const [index, item] of data.items.entries()) {
    formData.set(`items[${index}][quantity]`, String(item.quantity));
    formData.set(`items[${index}][productId]`, item.productId);
    formData.set(`items[${index}][type]`, item.type);
    if (item.type === "variable") {
      formData.set(`items[${index}][variantIndex]`, String(item.variantIndex));
    }
    formData.set(`items[${index}][logoPositionId]`, item.logoPosition);
    formData.set(
      `items[${index}][printingTechniqueId]`,
      item.printingTechniqueId
    );

    formData.append("logos", item.logo);
  }

  const res = await axios.post<OkResponse<{ id: string; orderNumber: string }>>(
    "/v1/orders/shopping-carts",
    formData
  );

  return res.data.data;
}
