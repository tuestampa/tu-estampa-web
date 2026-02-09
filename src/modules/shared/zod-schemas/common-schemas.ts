import { z } from "zod";

// Helper: Parse JSON string to array
export const jsonArray = <T extends z.ZodTypeAny>(itemSchema: T) =>
  z
    .string()
    .transform((val, ctx) => {
      try {
        return JSON.parse(val) as unknown;
      } catch {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid JSON string",
        });
        return z.NEVER;
      }
    })
    .pipe(z.array(itemSchema));

// Helper: Convert number (0/1) to boolean
export const booleanFromNumber = z
  .union([z.boolean(), z.number()])
  .transform((val) => (typeof val === "boolean" ? val : val === 1));

// Helper: Convert string to number
export const numberFromString = z
  .union([z.string(), z.number()])
  .transform((val) => (typeof val === "number" ? val : parseFloat(val)));
