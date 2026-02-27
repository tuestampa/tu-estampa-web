import axios from "@/modules/shared/components/axios";
import {
  CheckoutFormSchema,
  CheckoutSchemaV2,
  CheckoutSchemaV3,
} from "../zod-schemas/checkout-schemas";
import { ShoppingCartSchema } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import { okResponse, OkResponse } from "@/modules/shared/dtos/ok-response";
import {
  checkoutV2Response,
  checkoutV3Response,
} from "@/modules/checkout/dtos/checkout-dtos";
import { env } from "@/modules/shared/config/env";

export async function checkout({
  shoppingCart,
  checkout,
}: {
  shoppingCart: ShoppingCartSchema;
  checkout: CheckoutFormSchema;
}) {
  const formData = new FormData();

  // ORDER
  formData.set("order[storeId]", shoppingCart.storeId);
  formData.set("order[items][0][quantity]", String(shoppingCart.quantity));
  formData.set("order[items][0][productId]", shoppingCart.product.id);
  formData.set("order[items][0][type]", shoppingCart.product.type);
  if (shoppingCart.product.type === "variable") {
    formData.set(
      "order[items][0][variantIndex]",
      shoppingCart.product.variant.index.toString(),
    );
  }
  formData.set(
    "order[items][0][logoPositionId]",
    shoppingCart.customization.logoPosition,
  );
  formData.set(
    "order[items][0][printingTechniqueId]",
    shoppingCart.printingTechnique,
  );
  formData.set("logos", shoppingCart.customization.logo);
  formData.set("order[billingInfo][email]", checkout.email);
  formData.set("order[billingInfo][firstName]", checkout.firstName);
  formData.set("order[billingInfo][lastName]", checkout.lastName);
  formData.set("order[billingInfo][dni]", checkout.dni);
  formData.set("order[billingInfo][phoneNumber]", checkout.phoneNumber);
  // TODO: pass real city
  formData.set("order[billingInfo][city]", "C");

  // PAYMENT
  formData.set("payment[type]", checkout.payment.type);

  // SHIPPING
  formData.set("shipping[type]", checkout.shipping.type);
  if (checkout.shipping.type === "shipping") {
    formData.set(
      "shipping[address][lineOne]",
      checkout.shipping.addressLineOne,
    );
    if (checkout.shipping.addressLineTwo) {
      formData.set(
        "shipping[address][lineTwo]",
        checkout.shipping.addressLineTwo,
      );
    }
    formData.set("shipping[address][city]", checkout.shipping.addressCityId);
    formData.set(
      "shipping[address][postalCode]",
      checkout.shipping.addressPostalCode,
    );
    formData.set(
      "shipping[address][countryId]",
      "13204b6c-1b8d-496f-a665-c7a0495173b9",
    );

    formData.set("shipping[carrier][id]", checkout.shipping.carrier);
    formData.set("shipping[carrier][name]", checkout.shipping.carrier);
  }

  const { data } = await axios.post<
    OkResponse<{
      orderId: string;
      paymentId: string;
      shippingId: string;
      orderNumber: string;
      mercadoPagoPreference?: {
        id: string;
        initPoint: string;
      };
    }>
  >("/v1/orders/checkout", formData);

  return data.data;
}

export async function checkoutV2({ orderNumber, ...data }: CheckoutSchemaV2) {
  const res = await axios.post(`/v2/orders/${orderNumber}/checkout`, data);

  const parsed = okResponse(checkoutV2Response).parse(res.data).data;

  return parsed;
}

export async function checkoutV3({
  shoppingCartId,
  ...data
}: CheckoutSchemaV3) {
  const res = await axios.post(
    `${env.VITE_UNIFIED_API_URL}/v2/orders/${shoppingCartId}/checkout`,
    data,
  );

  const parsed = okResponse(checkoutV3Response).parse(res.data).data;

  return parsed;
}
