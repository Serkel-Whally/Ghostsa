import { Router } from "express";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { Listing } from "../models/Listing.js";
import { Order } from "../models/Order.js";
import { getPaymentProvider } from "../commerce/paymentProvider.js";

const router = Router();
const checkoutSchema = z.object({
  listingId: z.string().regex(/^[a-fA-F0-9]{24}$/),
  buyerEmail: z.string().email().max(254),
  buyerName: z.string().trim().max(100).optional(),
  returnUrl: z.string().url().max(500)
});

router.post("/", async (req, res) => {
  const provider = getPaymentProvider();
  if (process.env.MARKETPLACE_COMMERCE_ENABLED !== "true" || !provider) {
    return res.status(503).json({ error: "Checkout is not enabled. An approved payment provider and jurisdiction approval are required." });
  }
  const parsed = checkoutSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid checkout details", details: parsed.error.flatten().fieldErrors });
  let returnOrigin: string;
  try { returnOrigin = new URL(parsed.data.returnUrl).origin; } catch { return res.status(400).json({ error: "Invalid return URL" }); }
  const allowedOrigins = (process.env.FRONTEND_URL ?? "").split(",").map(value => { try { return new URL(value.trim()).origin; } catch { return ""; } }).filter(Boolean);
  if (!allowedOrigins.includes(returnOrigin)) return res.status(400).json({ error: "Return URL origin is not allowed" });
  const listing = await Listing.findOne({ _id: parsed.data.listingId, status: "approved", type: "paid", $or: [{ expiresAt: null }, { expiresAt: { $gt: new Date() } }] });
  if (!listing) return res.status(404).json({ error: "This paid listing is unavailable" });
  const reference = `GHOST-${randomUUID().replace(/-/g, "").toUpperCase()}`;
  const order = await Order.create({
    reference, listingId: listing._id, providerId: listing.providerId,
    buyerId: req.auth?.id ?? null, buyerEmail: parsed.data.buyerEmail,
    buyerName: parsed.data.buyerName, listingTitle: listing.title,
    amountMinor: listing.priceMinor, currency: listing.currency, status: "pending_payment"
  });
  try {
    const returnUrl = new URL(parsed.data.returnUrl);
    returnUrl.searchParams.set("reference", reference);
    const session = await provider.createCheckout({ orderReference: reference, amountMinor: order.amountMinor, currency: order.currency, buyerEmail: order.buyerEmail, returnUrl: returnUrl.toString() });
    order.paymentProvider = provider.name;
    order.paymentReference = session.providerReference;
    order.status = "payment_processing";
    await order.save();
    return res.status(201).json({ checkoutUrl: session.checkoutUrl, orderReference: reference });
  } catch {
    order.status = "cancelled";
    await order.save();
    return res.status(502).json({ error: "Unable to initialize payment. No payment was taken." });
  }
});

export default router;
