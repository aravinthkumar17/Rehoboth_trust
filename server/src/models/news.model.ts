import { Schema, model } from "mongoose";

export interface NewsItem {
  title: string;
  slug: string;
  date: Date;
  excerpt: string;
  body: string;
  images: string[];
  published: boolean;
}

const newsSchema = new Schema<NewsItem>(
  {
    title: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    date: { type: Date, required: true },
    excerpt: { type: String, required: true, trim: true },
    body: { type: String, required: true },
    images: { type: [String], default: [] },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const NewsItemModel = model<NewsItem>("NewsItem", newsSchema);
