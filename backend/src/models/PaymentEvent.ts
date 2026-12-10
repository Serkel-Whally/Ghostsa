import { Schema, model, models } from "mongoose";

const paymentEventSchema = new Schema({
  provider: { type: String, required: true, maxlength: 40 },
  eventId: { type: String, required: true, maxlength: 160 },
  orderReference: { type: String, required: true, index: true },
  providerReference: { type: String, required: true, maxlength: 160 },
  amountMinor: { type: Number, required: true, min: 0 },
  currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
  outcome: { type: String, enum: ["verified", "rejected"], required: true },
  processedAt: { type: Date, default: Date.now }
}, { timestamps: true, versionKey: false });
paymentEventSchema.index({ provider: 1, eventId: 1 }, { unique: true });
export const PaymentEvent = models.PaymentEvent || model("PaymentEvent", paymentEventSchema);
