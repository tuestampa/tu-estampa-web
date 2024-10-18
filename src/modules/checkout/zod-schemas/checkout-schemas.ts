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
