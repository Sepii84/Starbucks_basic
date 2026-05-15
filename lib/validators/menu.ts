import { z } from "zod";

export const menuCategories = [
  "Coffee",
  "Cold Drinks",
  "Tea",
  "Bakery",
  "Snacks",
  "Seasonal",
] as const;

const optionalImageUrl = z
  .union([z.string().trim().url("Image URL must be a valid URL."), z.literal("")])
  .optional()
  .transform((value) => (value ? value : undefined));

export const createMenuItemSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(100),
  description: z.string().trim().min(5, "Description must be at least 5 characters.").max(500),
  price: z.coerce.number().positive("Price must be greater than 0.").max(1000),
  category: z.enum(menuCategories),
  imageUrl: optionalImageUrl,
  isAvailable: z.coerce.boolean().optional().default(true),
  isFeatured: z.coerce.boolean().optional().default(false),
});

export const updateMenuItemSchema = createMenuItemSchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  "At least one menu field is required.",
);
