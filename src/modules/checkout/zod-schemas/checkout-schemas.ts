import { z } from "zod";

export const checkoutFormSchema = z.object({
  email: z
    .string({ invalid_type_error: "Ingresa un email válido" })
    .email("Ingresa un email válido"),
  firstName: z
    .string({ invalid_type_error: "Ingresa tu nombre" })
    .min(1, "El nombre no puede estar vacío"),
  lastName: z
    .string({ invalid_type_error: "Ingresa tu apellido" })
    .min(1, "El apellido no puede estar vacío"),
  dni: z
    .string({ invalid_type_error: "Ingresa tu dni o cuid" })
    .min(1, "El dni no puede estar vacío"),
  phoneNumber: z
    .string({ invalid_type_error: "Ingresa tu teléfono" })
    .min(1, "El teléfono no puede estar vacío"),
  shipping: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("pickup"),
    }),
    z.object({
      type: z.literal("shipping"),
      addressId: z
        .string({ invalid_type_error: "Selecciona la dirección de envió" })
        .uuid("Selecciona la dirección de envió"),
      addressLineOne: z.string().min(1, "Ingresa la dirección"),
      addressLineTwo: z.string().min(1, "Ingresa la calle").nullable(),
      addressCityId: z.string().min(1, "Ingresa la ciudad"),
      addressPostalCode: z.string().min(1, "Ingresa el código postal"),
      carrier: z.string().min(1, "Selecciona la empresa de envios"),
    }),
  ]),
  payment: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("mercado_pago"),
    }),
  ]),
});

export type CheckoutFormSchema = z.infer<typeof checkoutFormSchema>;

export const defaultCheckoutValues = (): CheckoutFormSchema => ({
  email: "",
  firstName: "",
  lastName: "",
  dni: "",
  phoneNumber: "",
  shipping: {
    type: "shipping",
    addressId: "",
    addressLineOne: "",
    addressLineTwo: "",
    addressCityId: "",
    addressPostalCode: "",
    carrier: "",
  },
  payment: { type: "mercado_pago" },
});

export const checkoutSchemaV2 = z.object({
  orderNumber: z.string().min(1, "Ingresa un numero de orden"),
  billingInfo: z.object({
    email: z.string().email("Ingresa un email válido"),
    firstName: z
      .string({ invalid_type_error: "Ingresa tu nombre" })
      .min(1, "El nombre no puede estar vacío"),
    lastName: z
      .string({ invalid_type_error: "Ingresa tu apellido" })
      .min(1, "El apellido no puede estar vacío"),
    phoneNumber: z
      .string({ invalid_type_error: "Ingresa tu teléfono" })
      .min(1, "El teléfono no puede estar vacío"),
    dni: z
      .string({ invalid_type_error: "Ingresa tu dni o cuid" })
      .min(1, "El dni no puede estar vacío"),
    city: z.string().min(1, "Ingresa la ciudad"),
  }),
  paymentMethod: z.enum(["mercado_pago"]),
  deliveryMethod: z.discriminatedUnion("type", [
    z.object({ type: z.literal("pickup") }),
    z.object({
      type: z.literal("shipping"),
      address: z.object({
        id: z.string().uuid(),
        street: z.string().min(1, "Ingresa la calle"),
        city: z.string().min(1, "Ingresa la ciudad"),
        state: z.string().min(1, "Ingresa el estado"),
        postalCode: z
          .string()
          .min(1, "Ingresa el codigo postal")
          .max(10, "El codigo postal no puede tener mas de 10 caracteres"),
        country: z.string().min(1, "Ingresa el pais"),
      }),
      carrier: z.string().min(1, "Ingresa el carrier"),
      service: z.string().min(1, "Ingresa el servicio"),
    }),
  ]),
});

export type CheckoutSchemaV2 = z.infer<typeof checkoutSchemaV2>;
export const defaultCheckoutV2Values = (
  initial?: Partial<CheckoutSchemaV2>
): CheckoutSchemaV2 => ({
  orderNumber: "",
  billingInfo: {
    email: "",
    firstName: "",
    lastName: "",
    dni: "",
    phoneNumber: "",
    city: "",
  },
  paymentMethod: "mercado_pago",
  deliveryMethod: {
    type: "shipping",
    address: {
      id: "",
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
    carrier: "DPD",
    service: "Standard",
  },
  ...initial,
});
