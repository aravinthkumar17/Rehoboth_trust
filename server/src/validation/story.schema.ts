import { z } from "zod";

const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase, hyphenated");

const storyFields = {
  title: z.string().min(1),
  slug,
  excerpt: z.string().min(1),
  body: z.string().min(1),
  images: z.array(z.string().url()),
  location: z.string().optional(),
  consentObtained: z.boolean(),
  featured: z.boolean(),
  published: z.boolean(),
};

export const storySchema = z.object({
  ...storyFields,
  images: storyFields.images.default([]),
  featured: storyFields.featured.default(false),
  published: storyFields.published.default(false),
});

// No .default() here: on a PATCH, a field the caller omits must stay
// untouched, not get reset to the field's create-time default.
export const storyUpdateSchema = z.object(storyFields).partial();
