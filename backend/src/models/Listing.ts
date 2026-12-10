import { Schema, model, models } from "mongoose";

const listingSchema = new Schema({
  providerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 3000 },
  sport: { type: String, required: true, trim: true, maxlength: 60, index: true },
  eventName: { type: String, trim: true, maxlength: 120 },
  eventAt: { type: Date },
  type: { type: String, enum: ["free", "paid"], required: true, index: true },
  priceMinor: { type: Number, min: 0, default: 0 },
  currency: { type: String, default: "GHS", uppercase: true, minlength: 3, maxlength: 3 },
  privateCode: { type: String, required: true, select: false },
  status: { type: String, enum: ["draft", "pending_review", "approved", "rejected", "suspended"], default: "draft", index: true },
  moderationNote: { type: String, maxlength: 500 },
  expiresAt: { type: Date, index: true }
}, { timestamps: true });

listingSchema.index({ status: 1, type: 1, createdAt: -1 });
listingSchema.index({ title: "text", description: "text", sport: "text", eventName: "text" });

export const Listing = models.Listing || model("Listing", listingSchema);
