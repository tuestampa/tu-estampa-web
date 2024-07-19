import { z } from "zod";

export const addressFormSchema = z.object({
  id: z.string().uuid("Ingrese un id válido"),
  name: z.string().min(1, "Ingrese un nombre valido"),
  lineOne: z.string().min(1, "Ingrese una direccion valida"),
  lineTwo: z.string().min(1, "Ingrese una segunda direccion valida"),
  countryId: z.string().uuid("Ingrese un id de pais válido"),
  city: z.string().min(1, "Ingrese una ciudad"),
  postalCode: z.string().min(1, "Ingrese un codigo postal"),
});
export type AddressFormSchema = z.infer<typeof addressFormSchema>;
