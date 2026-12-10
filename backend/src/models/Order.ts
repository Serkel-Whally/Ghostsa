import { Schema, model, models } from "mongoose";

const orderSchema = new Schema({
  reference: { type: String, required: true, unique: true, index: true },
  listingId: { type: Schema.Types.ObjectId, ref: "Listing", required: true, index: true },
  providerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  buyerId: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
  buyerEmail: { type: String, required: true, lowercase: true, trim: true, maxlength: 254 },
  buyerName: { type: String, trim: true, maxlength: 100 },
  listingTitle: { type: String, required: true, maxlength: 100 },
  amountMinor: { type: Number, required: true, min: 1 },
  currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
  status: { type: String, enum: ["pending_payment", "payment_processing", "paid", "delivery_available", "refunded", "disputed", "cancelled", "expired"], default: "pending_payment", index: true },
  paymentProvider: { type: String, default: null },
  paymentReference: { type: String, default: null, index: true },
  paidAt: { type: Date, default: null },
  metadata: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true, versionKey: false });

orderSchema.index({ providerId: 1, createdAt: -1 });
orderSchema.index({ buyerEmail: 1, createdAt: -1 });
export const Order = models.Order || model("Order", orderSchema);
