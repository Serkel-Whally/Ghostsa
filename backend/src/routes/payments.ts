import { Router } from "express";
import { createHash, randomBytes } from "node:crypto";
import { Order } from "../models/Order.js";
import { DeliveryGrant } from "../models/DeliveryGrant.js";
import { Listing } from "../models/Listing.js";
import { decryptPrivateCode } from "../utils/secureCode.js";
import { getPaymentProvider } from "../commerce/paymentProvider.js";
import { settleVerifiedPayment } from "../commerce/settlePayment.js";

const router = Router();

router.post("/webhook", async (req, res) => {
  const provider = getPaymentProvider();
  if (!provider) return res.status(503).json({ error: "No approved payment provider is configured" });
  try {
    const payment = await provider.verifyWebhook(Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body)), req.headers);
    const result = await settleVerifiedPayment(provider.name, payment);
    return res.json({ received: true, duplicate: result.duplicate });
  } catch {
    return res.status(400).json({ error: "Payment notification could not be verified or reconciled" });
  }
});

router.get("/orders/:reference/status", async (req, res) => {
  const order = await Order.findOne({ reference: req.params.reference }).select("reference listingTitle amountMinor currency status createdAt paidAt");
  if (!order) return res.status(404).json({ error: "Order not found" });
  return res.json({ order });
});

router.get("/delivery/:token", async (req, res) => {
  const token = req.params.token;
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return res.status(404).json({ error: "Delivery not found" });
  const tokenHash = createHash("sha256").update(token).digest("hex");
  const grant = await DeliveryGrant.findOne({ tokenHash, revokedAt: null, expiresAt: { $gt: new Date() } });
  if (!grant) return res.status(404).json({ error: "Delivery not found or expired" });
  const order = await Order.findOne({ _id: grant.orderId, status: "delivery_available" });
  if (!order) return res.status(404).json({ error: "Delivery not found" });
  const listing = await Listing.findById(order.listingId).select("+privateCode");
  if (!listing) return res.status(404).json({ error: "Delivery content is unavailable" });
  const privateCode = decryptPrivateCode(listing.privateCode);
  grant.accessedAt = new Date();
  await grant.save();
  res.setHeader("Cache-Control", "no-store, private");
  res.setHeader("Pragma", "no-cache");
  return res.json({ orderReference: order.reference, listingTitle: order.listingTitle, privateCode, expiresAt: grant.expiresAt });
});

export default router;
