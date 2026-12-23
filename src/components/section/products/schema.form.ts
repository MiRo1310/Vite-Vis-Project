import { toTypedSchema } from "@vee-validate/zod";
import { z } from "zod";
import { PRODUCT_NAME_MAX_LENGTH, PRODUCT_NAME_MIN_LENGTH } from "@/constants/recipe.ts";

export const formSchemaProduct = toTypedSchema(
  z.object({
    name: z
      .string()
      .min(PRODUCT_NAME_MIN_LENGTH, { error: `Der Name muss mindestens ${PRODUCT_NAME_MIN_LENGTH} Zeichen haben` })
      .max(PRODUCT_NAME_MAX_LENGTH, { error: `Der Name darf max. ${PRODUCT_NAME_MAX_LENGTH} Zeichen lang sein` }),
    category: z.string().min(2, { error: "Eine Kategorie muss gewählt werden" }),
    carbs: z.number().optional().nullable(),
    fat: z.number().optional().nullable(),
    kcal: z.number().optional().nullable(),
    protein: z.number().optional().nullable(),
    salt: z.number().optional().nullable(),
    sugar: z.number().optional().nullable(),
    ean: z.string().optional().nullable(),
    amount: z.number().positive({ error: "Die Menge muss größer als 0 sein" }),
    unitId: z.string("Wähle eine Einheit").min(1, { error: "Wähle eine Einheit" }),
    productUnits: z.array(
      z.object({
        id: z.uuidv4().optional(),
        amount: z.number("Gib einen Wert ein").positive(),
        unitId: z.string("Wähle eine Einheit").min(1, { error: "Wähle eine Einheit" }),
      }),
    ),
  }),
);
