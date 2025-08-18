import { z } from "zod";

const operatorSchema = z.enum([
  "=",
  "!=",
  "<",
  "<=",
  ">",
  ">=",
  "contains",
  "contains by score",
  "not contains",
]);

const filterSchema = z.object({
  field: z.string().min(1, "El campo es requerido"),
  operator: operatorSchema,
  value: z.string(),
});

const sortSchema = z.object({
  field: z.string().min(1, "El campo es requerido"),
  direction: z.enum(["asc", "desc"]),
});

export const strictCriteriaSchema = z.object({
  size: z
    .number()
    .int("El tamaño debe ser un número entero")
    .positive("El tamaño debe ser mayor a 0"),
  page: z
    .number()
    .int("La página debe ser un número entero")
    .min(0, "La página debe ser mayor o igual a 0"),
  filters: z.array(filterSchema),
  sorts: z.array(sortSchema),
});

export type StrictCriteriaSchema = z.infer<typeof strictCriteriaSchema>;

// Optional: Schema for the regular Criteria type as well
export const criteriaSchema = z.object({
  size: z
    .number()
    .int("El tamaño debe ser un número entero")
    .positive("El tamaño debe ser mayor a 0")
    .optional(),
  page: z
    .number()
    .int("La página debe ser un número entero")
    .min(0, "La página debe ser mayor o igual a 0")
    .optional(),
  filters: z.array(filterSchema).optional(),
  sorts: z.array(sortSchema).optional(),
});

export type CriteriaSchema = z.infer<typeof criteriaSchema>;
