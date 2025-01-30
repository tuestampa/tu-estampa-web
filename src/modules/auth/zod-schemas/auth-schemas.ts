import { z } from "zod";

export const registerBuyerFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "El nombre y apellido son requeridos")
    .max(100, "El máximo de caracteres es 100"),
  email: z.string().email("Ingrese un email válido"),
  phone: z.string().min(1, "El teléfono es requerido"),
  password: z.string().min(8, "La contraseña debe tener mínimo 8 caracteres"),
  acceptTermsOfService: z
    .boolean({ message: "Debe aceptar los términos y condiciones" })
    .refine((val) => val, {
      message: "Debe aceptar los términos y condiciones",
    }),
  acceptNewsAndOffers: z.boolean().optional(),
});

export type RegisterBuyerFormSchema = z.infer<typeof registerBuyerFormSchema>;

export const registerSellerFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "El nombre y apellido son requeridos")
    .max(100, "El máximo de caracteres es 100"),
  email: z.string().email("Ingrese un email válido"),
  phone: z.string().min(1, "El teléfono es requerido"),
  password: z.string().min(8, "La contraseña debe tener mínimo 8 caracteres"),
  acceptTermsOfService: z
    .boolean({ message: "Debe aceptar los términos y condiciones" })
    .refine((val) => val, {
      message: "Debe aceptar los términos y condiciones",
    }),
  acceptNewsAndOffers: z.boolean().optional(),
});

export type RegisterSellerFormSchema = z.infer<typeof registerSellerFormSchema>;

export const loginFormSchema = z.object({
  email: z.string().email("Ingrese un email válido"),
  password: z.string().min(8, "La contraseña debe tener mínimo 8 caracteres"),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
