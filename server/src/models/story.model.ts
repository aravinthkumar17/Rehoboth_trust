import { Schema, model } from "mongoose";

export interface Story {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  images: string[];
  location?: string;
  consentObtained: boolean;
  featured: boolean;
  published: boolean;
  publishedAt?: Date;
}

const storySchema = new Schema<Story>(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    excerpt: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    images: { type: [String], default: [] },
    location: { type: String, trim: true },
    consentObtained: { type: Boolean, required: true, default: false },
    featured: { type: Boolean, default: false },
    published: { type: Boolean, default: false },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

export const StoryModel = model<Story>("Story", storySchema);
