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
  formData.set("order[billingInfo][city]", "C");

  // PAYMENT
  formData.set("payment[id]", v4());
  formData.set("payment[type]", checkout.payment.type);

  // SHIPPING
  formData.set("shipping[id]", v4());
  formData.set("shipping[type]", checkout.shipping.type);
  if (checkout.shipping.type === "shipping") {
    formData.set(
      "shipping[address][lineOne]",
      "Los guayos II  Manzana f5 casa 6"
    );
    formData.set("shipping[address][lineTwo]", "Calle Las hortencias");
    formData.set("shipping[address][city]", "C");
    formData.set("shipping[address][postalCode]", "1109");
    formData.set(
      "shipping[address][countryId]",
      "13204b6c-1b8d-496f-a665-c7a0495173b9"
    );
    formData.set("shipping[carrier][id]", checkout.shipping.carrier);
    formData.set("shipping[carrier][name]", checkout.shipping.carrier);
  }

  await axios.post("/v1/orders/checkout", formData);
}
