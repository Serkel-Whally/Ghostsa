import { Schema, model, models } from "mongoose";

const outboxSchema = new Schema({
  kind: { type: String, enum: ["buyer_delivery"], required: true },
  recipient: { type: String, required: true, maxlength: 254 },
  subject: { type: String, required: true, maxlength: 180 },
  encryptedPayload: { type: String, required: true, select: false },
  status: { type: String, enum: ["pending", "processing", "sent", "failed"], default: "pending", index: true },
  attempts: { type: Number, default: 0 },
  nextAttemptAt: { type: Date, default: Date.now, index: true },
  lockedAt: { type: Date, default: null },
  sentAt: { type: Date, default: null },
  lastError: { type: String, maxlength: 300 }
}, { timestamps: true, versionKey: false });

outboxSchema.index({ status: 1, nextAttemptAt: 1 });
export const OutboxMessage = models.OutboxMessage || model("OutboxMessage", outboxSchema);
