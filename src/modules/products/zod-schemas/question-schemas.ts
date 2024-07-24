import { z } from "zod";

export const questionFormSchema = z.object({
  id: z.string().uuid(),
  content: z
    .string()
    .min(1, "La pregunta no puede estar vacía")
    .max(255, "El máximo de caracteres es 255"),
  productId: z.string().uuid("Ingresa un producto válido"),
});

export type QuestionFormSchema = z.infer<typeof questionFormSchema>;
