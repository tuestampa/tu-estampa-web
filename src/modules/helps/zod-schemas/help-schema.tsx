import { z } from "zod";

export const helpAddFormSchema = z.object({
  id: z.string().uuid(),
  categoryId: z.string().min(1, "la categoria es requerida"),
  name: z
    .string()
    .min(1, "El tamaño es requerido")
    .max(100, "El nombre no puede tener más de 30 caracteres"),
  email: z.string().email("Ingrese un email válido"),
  phone: z
    .string()
    .min(1, "el telefono es requerido")
    .max(10, "el telefono no puede tener más de 10 caracteres"),
  content: z.string().min(1, "el comentario es requerido"),
});

export type HelpAddFormSchema = z.infer<typeof helpAddFormSchema>;
