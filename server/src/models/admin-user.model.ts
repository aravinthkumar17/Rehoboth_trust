import { Schema, model, type HydratedDocument, type Model } from "mongoose";
import bcrypt from "bcryptjs";

export const ADMIN_ROLES = ["admin", "superadmin"] as const;
export type AdminRole = (typeof ADMIN_ROLES)[number];

export interface AdminUser {
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  lastLoginAt?: Date;
}

export interface AdminUserMethods {
  comparePassword(candidate: string): Promise<boolean>;
}

export type AdminUserDocument = HydratedDocument<AdminUser, AdminUserMethods>;
type AdminUserModelType = Model<AdminUser, object, AdminUserMethods>;

const adminUserSchema = new Schema<
  AdminUser,
  AdminUserModelType,
  AdminUserMethods
>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ADMIN_ROLES, default: "admin" },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

adminUserSchema.methods.comparePassword = function (candidate: string) {
  return bcrypt.compare(candidate, this.passwordHash);
};

adminUserSchema.set("toJSON", {
  transform: (_doc, ret) => {
    const { passwordHash: _passwordHash, ...rest } = ret;
    return rest;
  },
});

export const AdminUserModel = model<AdminUser, AdminUserModelType>(
  "AdminUser",
  adminUserSchema
);
