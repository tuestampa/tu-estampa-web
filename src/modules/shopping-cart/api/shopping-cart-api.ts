import axios from "@/modules/shared/components/axios";
import { env } from "@/modules/shared/config/env";
import { okResponse, OkResponse } from "@/modules/shared/dtos/ok-response";
import { apiAsset } from "@/modules/shared/util/url";
import {
  ShoppingCartDto,
  shoppingCartDto,
} from "@/modules/shopping-cart/dtos/shopping-cart-dtos";
import { CreateShoppingCartSchema } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import { CreateShoppingCartSchema as CreateShoppingCartSchemaV2 } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas-v2";
import { createShoppingCartResponseDto } from "../dtos/create-shopping-cart-response";
import { ShoppingCart } from "@/modules/shopping-cart/entities/shopping-cart";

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
      item.printingTechniqueId,
    );
    if (item.notes) {
      formData.set(`items[${index}][notes]`, item.notes);
    }

    formData.append("logos", item.logo);
  }

  const res = await axios.post<OkResponse<{ id: string; orderNumber: string }>>(
    "/v1/orders/shopping-carts",
    formData,
  );

  return res.data.data;
}

export async function getOneShoppingCart(
  orderNumber: string,
): Promise<ShoppingCartDto> {
  const res = await axios.get(`/v1/orders/shopping-carts/${orderNumber}`);

  const parsed = okResponse(shoppingCartDto).parse(res.data).data;

  return {
    ...parsed,
    store: {
      ...parsed.store,
      logo: apiAsset(parsed.store.logo),
    },
    items: parsed.items.map((item) => ({
      ...item,
      productImage: apiAsset(item.productImage),
      logo: apiAsset(item.logo),
    })),
  };
}

export async function createShoppingCartV2(data: CreateShoppingCartSchemaV2) {
  const res = await axios.post<unknown>(
    `${env.VITE_UNIFIED_API_URL}/v2/shopping-carts`,
    data,
  );

  return createShoppingCartResponseDto.parse(res.data);
}

export async function getOneShoppingCartById(shoppingCartId: string) {
  const res = await axios.get(
    `${env.VITE_UNIFIED_API_URL}/v2/shopping-carts/${shoppingCartId}`,
  );

  return okResponse(ShoppingCart).parse(res.data).data;
}

export async function getActiveShoppingCartId() {
  const { data } = await axios.get("/v1/orders/shopping-carts/active");

  const parsed = okResponse(
    shoppingCartDto.pick({ id: true, orderNumber: true }),
  ).parse(data).data;

  return parsed;
}
