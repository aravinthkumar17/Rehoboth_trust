import { Schema, model } from "mongoose";

export interface Banner {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  order: number;
  active: boolean;
}

const bannerSchema = new Schema<Banner>(
  {
    image: { type: String, required: true, trim: true },
    eyebrow: { type: String, trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    order: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const BannerModel = model<Banner>("Banner", bannerSchema);
