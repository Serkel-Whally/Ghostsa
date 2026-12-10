import { createHash, randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { Order } from "../models/Order.js";
import { PaymentEvent } from "../models/PaymentEvent.js";
import { LedgerEntry } from "../models/LedgerEntry.js";
import { DeliveryGrant } from "../models/DeliveryGrant.js";
import { OutboxMessage } from "../models/OutboxMessage.js";
import { encryptPrivateCode } from "../utils/secureCode.js";
import { validateVerifiedPayment } from "./paymentValidation.js";
import type { VerifiedPayment } from "./paymentProvider.js";

export async function settleVerifiedPayment(provider: string, payment: VerifiedPayment) {
  const session = await mongoose.startSession();
  let result: { duplicate: boolean; orderReference: string } | undefined;
  try {
    await session.withTransaction(async () => {
      const duplicate = await PaymentEvent.findOne({ provider, eventId: payment.eventId }).session(session);
      if (duplicate) {
        result = { duplicate: true, orderReference: duplicate.orderReference };
        return;
      }
      const order = await Order.findOne({ reference: payment.orderReference }).session(session);
      if (!order) throw new Error("Unknown order reference");
      const mismatch = validateVerifiedPayment(order, payment);
      if (mismatch) throw new Error(mismatch);
      const deliveryToken = randomBytes(32).toString("base64url");
      const tokenHash = createHash("sha256").update(deliveryToken).digest("hex");
      const commissionBps = Number(process.env.PLATFORM_COMMISSION_BPS ?? 1000);
      if (!Number.isInteger(commissionBps) || commissionBps < 0 || commissionBps > 5000) throw new Error("PLATFORM_COMMISSION_BPS must be between 0 and 5000");
      const commission = Math.floor(order.amountMinor * commissionBps / 10000);
      const providerNet = order.amountMinor - commission;
      await PaymentEvent.create([{ provider, eventId: payment.eventId, orderReference: order.reference, providerReference: payment.providerReference, amountMinor: payment.amountMinor, currency: payment.currency, outcome: "verified" }], { session });
      order.status = "delivery_available";
      order.paymentProvider = provider;
      order.paymentReference = payment.providerReference;
      order.paidAt = new Date();
      await order.save({ session });
      await LedgerEntry.insertMany([
        { entryKey: order.reference + ":gross", orderId: order._id, providerId: order.providerId, type: "sale_gross", amountMinor: order.amountMinor, currency: order.currency, description: "Verified sale gross" },
        { entryKey: order.reference + ":commission", orderId: order._id, providerId: order.providerId, type: "platform_commission", amountMinor: -commission, currency: order.currency, description: "Platform commission" },
        { entryKey: order.reference + ":provider-net", orderId: order._id, providerId: order.providerId, type: "provider_net", amountMinor: providerNet, currency: order.currency, description: "Provider net proceeds (not yet withdrawable)" }
      ], { session });
      await DeliveryGrant.create([{ orderId: order._id, tokenHash, expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) }], { session });
      const baseUrl = (process.env.FRONTEND_URL ?? "").split(",")[0].trim().replace(/\/$/, "");
      if (!baseUrl) throw new Error("FRONTEND_URL is required to queue delivery email");
      const deliveryUrl = baseUrl + "/delivery/" + deliveryToken;
      await OutboxMessage.create([{
        kind: "buyer_delivery",
        recipient: order.buyerEmail,
        subject: "Your GhostMarketplace purchase is ready",
        encryptedPayload: encryptPrivateCode(JSON.stringify({ orderReference: order.reference, listingTitle: order.listingTitle, deliveryUrl })),
        status: "pending",
        nextAttemptAt: new Date()
      }], { session });
      result = { duplicate: false, orderReference: order.reference };
    });
  } finally {
    await session.endSession();
  }
  if (!result) throw new Error("Payment settlement did not complete");
  return result;
}
