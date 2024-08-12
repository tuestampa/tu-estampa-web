import axios from "@/modules/shared/components/axios";
import { CheckoutFormSchema } from "../zod-schemas/checkout-schemas";
import { ShoppingCartSchema } from "@/modules/shopping-cart/zod-schemas/shopping-cart-schemas";
import { v4 } from "uuid";

export async function checkout({
  shoppingCart,
  checkout,
}: {
  shoppingCart: ShoppingCartSchema;
  checkout: CheckoutFormSchema;
}) {
  const formData = new FormData();

  // ORDER
  formData.set("order[id]", v4());
  formData.set("order[items][0][quantity]", String(shoppingCart.quantity));
  formData.set("order[items][0][productId]", shoppingCart.product.id);
  formData.set(
    "order[items][0][logoPositionId]",
    shoppingCart.customization.logoPosition
  );
  formData.set("logos", shoppingCart.customization.logo);
  formData.set("order[billingInfo][email]", checkout.email);
  formData.set("order[billingInfo][firstName]", checkout.firstName);
  formData.set("order[billingInfo][lastName]", checkout.lastName);
  formData.set("order[billingInfo][dni]", checkout.dni);
  formData.set("order[billingInfo][phoneNumber]", checkout.phoneNumber);

  // PAYMENT
  formData.set("payment[id]", v4());
  formData.set("payment[type]", checkout.payment.type);

  // SHIPPING
  formData.set("shipping[id]", v4());
  formData.set("shipping[type]", checkout.shipping.type);
  if (checkout.shipping.type === "shipping") {
    formData.set("shipping[address][id]", checkout.shipping.addressId);
  }

  await axios.post("/v1/orders/checkout", formData);
}
