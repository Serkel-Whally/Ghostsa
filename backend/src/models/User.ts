import { Schema, model, models, type InferSchemaType } from "mongoose";

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, lowercase: true, trim: true, unique: true, index: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ["buyer", "provider", "moderator", "admin"], default: "buyer", index: true },
  status: { type: String, enum: ["active", "suspended", "pending"], default: "active", index: true },
  providerVerification: { type: String, enum: ["not_started", "pending", "verified", "rejected"], default: "not_started" }
}, { timestamps: true });

export type UserDocument = InferSchemaType<typeof userSchema>;
export const User = models.User || model("User", userSchema);
