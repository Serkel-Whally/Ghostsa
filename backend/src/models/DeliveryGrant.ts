import { Schema, model, models } from "mongoose";

const deliveryGrantSchema = new Schema({
  orderId: { type: Schema.Types.ObjectId, ref: "Order", required: true, unique: true, index: true },
  tokenHash: { type: String, required: true, unique: true },
  expiresAt: { type: Date, required: true, index: { expires: 0 } },
  accessedAt: { type: Date, default: null },
  revokedAt: { type: Date, default: null }
}, { timestamps: true, versionKey: false });
export const DeliveryGrant = models.DeliveryGrant || model("DeliveryGrant", deliveryGrantSchema);
