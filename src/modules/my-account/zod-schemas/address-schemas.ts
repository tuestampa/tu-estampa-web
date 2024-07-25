import { z } from "zod";

export const addressFormSchema = z.object({
  id: z.string().uuid("Ingrese un id válido"),
  name: z.string().min(1, "Ingrese un nombre valido"),
  lineOne: z
    .string()
    .min(1, "Ingrese una direccion valida")
    .max(100, "El máximo de caracteres es 100"),
  lineTwo: z
    .string()
    .min(1, "Ingresa una calle válida.")
    .max(100, "El máximo de caracteres es 100")
    .nullable()
    .default(null),
  countryId: z.string().uuid("Ingrese un id de pais válido"),
  city: z.string().min(1, "Ingrese una ciudad"),
  postalCode: z.string().min(1, "Ingrese un codigo postal"),
});
export type AddressFormSchema = z.infer<typeof addressFormSchema>;
