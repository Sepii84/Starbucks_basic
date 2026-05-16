import { z } from "zod";

export const addOrderItemSchema = z.object({
  menuItemId: z.string().trim().min(1, "Menu item is required."),
  quantity: z.coerce.number().int().min(1).max(20).optional().default(1),
});
