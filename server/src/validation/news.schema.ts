import { z } from "zod";

const slug = z
  .string()
  .min(1)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase, hyphenated");

const newsFields = {
  title: z.string().min(1),
  slug,
  date: z.coerce.date(),
  excerpt: z.string().min(1),
  body: z.string().min(1),
  images: z.array(z.string().url()),
  published: z.boolean(),
};

export const newsSchema = z.object({
  ...newsFields,
  images: newsFields.images.default([]),
  published: newsFields.published.default(false),
});

// No .default() here: on a PATCH, a field the caller omits must stay
// untouched, not get reset to the field's create-time default.
export const newsUpdateSchema = z.object(newsFields).partial();
