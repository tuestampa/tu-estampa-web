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
      .min(6, "El teléfono debe tener al menos 6 caracteres")
      .pipe(
        z.coerce.number({ invalid_type_error: "Ingresa tu teléfono" }).int()
      )
      .transform((value) => value.toString()),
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
        id: z.string().uuid("Selecciona la dirección de envió"),
        lineOne: z
          .string()
          .min(1, "La dirección es requerida")
          .max(255, "El máximo de caracteres es 255"),
        lineTwo: z
          .string()
          .min(1, "La dirección 2 no puede estar vacia")
          .max(255, "El máximo de caracteres es 255")
          .nullable()
          .default(null),
        city: z
          .string()
          .min(1, "La ciudad no puede estar vacía")
          .max(150, "El máximo de caracteres es 150"),
        countryId: z.string(),
        postalCode: z
          .string()
          .min(1, "El código postal no puede estar vacío")
          .max(10, "El máximo de caracteres es 10"),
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
      lineOne: "",
      lineTwo: "",
      city: "",
      countryId: "",
      postalCode: "",
    },
    carrier: "DPD",
    service: "Standard",
  },
  ...initial,
});

// ── Checkout V3 ──────────────────────────────────────────────────────

export const checkoutSchemaV3 = z.object({
  shoppingCartId: z.string().uuid("Ingresa un id de carrito válido"),
  billingInfo: z.object({
    email: z.string().email("Ingresa un email válido"),
    firstName: z
      .string({ invalid_type_error: "Ingresa tu nombre" })
      .min(1, "El nombre no puede estar vacío"),
    lastName: z
      .string({ invalid_type_error: "Ingresa tu apellido" })
      .min(1, "El apellido no puede estar vacío"),
    cityId: z.string().min(1, "Ingresa la ciudad"),
    phoneNumber: z
      .string({ invalid_type_error: "Ingresa tu teléfono" })
      .min(6, "El teléfono debe tener al menos 6 caracteres")
      .pipe(
        z.coerce.number({ invalid_type_error: "Ingresa tu teléfono" }).int(),
      )
      .transform((value) => value.toString()),
  }),
  paymentMethod: z.object({
    type: z.enum(["mercado_pago"]),
  }),
  deliveryMethod: z.discriminatedUnion("type", [
    z.object({ type: z.literal("pickup") }),
    z.object({
      type: z.literal("shipping"),
      address: z.object({
        lineOne: z
          .string()
          .min(1, "La dirección es requerida")
          .max(255, "El máximo de caracteres es 255"),
        lineTwo: z
          .string()
          .max(255, "El máximo de caracteres es 255")
          .nullable()
          .default(null),
        city: z
          .string()
          .min(1, "La ciudad no puede estar vacía")
          .max(150, "El máximo de caracteres es 150"),
        postalCode: z
          .string()
          .min(1, "El código postal no puede estar vacío")
          .max(10, "El máximo de caracteres es 10"),
        countryId: z.string().min(1, "Ingresa el país"),
      }),
      carrierId: z.string().min(1, "Ingresa el carrier"),
      service: z.string().min(1, "Ingresa el servicio"),
    }),
  ]),
});

export type CheckoutSchemaV3 = z.infer<typeof checkoutSchemaV3>;

export const defaultCheckoutV3Values = (
  initial?: Partial<CheckoutSchemaV3>,
): CheckoutSchemaV3 => ({
  shoppingCartId: "",
  billingInfo: {
    email: "",
    firstName: "",
    lastName: "",
    cityId: "",
    phoneNumber: "",
  },
  paymentMethod: { type: "mercado_pago" },
  deliveryMethod: {
    type: "shipping",
    address: {
      lineOne: "",
      lineTwo: "",
      city: "",
      postalCode: "",
      countryId: "AR",
    },
    carrierId: "DPD",
    service: "Standard",
  },
  ...initial,
});
