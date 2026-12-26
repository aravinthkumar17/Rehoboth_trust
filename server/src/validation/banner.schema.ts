import { z } from "zod";

const bannerFields = {
  image: z.string().url(),
  eyebrow: z.string().optional(),
  title: z.string().min(1),
  subtitle: z.string().optional(),
  order: z.coerce.number().int(),
  active: z.boolean(),
};

export const bannerSchema = z.object({
  ...bannerFields,
  order: bannerFields.order.default(0),
  active: bannerFields.active.default(true),
});

// No .default() here: on a PATCH, a field the caller omits must stay
// untouched, not get reset to the field's create-time default.
export const bannerUpdateSchema = z.object(bannerFields).partial();
