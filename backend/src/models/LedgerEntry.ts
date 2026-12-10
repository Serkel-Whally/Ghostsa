import { Schema, model, models } from "mongoose";

const ledgerEntrySchema = new Schema({
  entryKey: { type: String, required: true, unique: true, index: true },
  orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true, index: true },
  providerId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type: { type: String, enum: ["sale_gross", "platform_commission", "provider_net", "refund", "reversal"], required: true },
  amountMinor: { type: Number, required: true },
  currency: { type: String, required: true, uppercase: true, minlength: 3, maxlength: 3 },
  description: { type: String, maxlength: 180 }
}, { timestamps: true, versionKey: false });
ledgerEntrySchema.index({ providerId: 1, createdAt: -1 });
export const LedgerEntry = models.LedgerEntry || model("LedgerEntry", ledgerEntrySchema);
