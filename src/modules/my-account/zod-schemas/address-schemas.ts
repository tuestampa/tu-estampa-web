import { z } from "zod";

export const addressFormSchema = z.object({
  country: z.string().min(1, "Ingrese el pais"),
  postalCode: z.string().min(1, "Ingrese el codigo postal"),
  street: z.string().min(7, "Ingrese la calle").optional().default(""),
  phoneNumber: z.string().min(7, "Ingrese el teléfono").optional().default(""),
  departament: z.string().min(7, "Ingrese un depatamento"),
  recipient: z.string().min(7, "Ingrese el receptor").optional().default(""),
});

export type AddressFormSchema = z.infer<typeof addressFormSchema>;
