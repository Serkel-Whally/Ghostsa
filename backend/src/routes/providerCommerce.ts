import { Router } from "express";
import { requireAuth, allowRoles } from "../middleware/auth.js";
import { Order } from "../models/Order.js";
import { LedgerEntry } from "../models/LedgerEntry.js";

const router = Router();
router.use(requireAuth, allowRoles("provider", "admin"));

router.get("/orders", async (req, res) => {
  const page = Math.max(1, Math.min(1000, Number(req.query.page) || 1));
  const limit = Math.max(1, Math.min(50, Number(req.query.limit) || 20));
  const [items, total] = await Promise.all([
    Order.find({ providerId: req.auth!.id }).select("reference listingTitle amountMinor currency status createdAt paidAt").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Order.countDocuments({ providerId: req.auth!.id })
  ]);
  return res.json({ items, pagination: { page, limit, total } });
});

router.get("/earnings", async (req, res) => {
  const entries = await LedgerEntry.find({ providerId: req.auth!.id }).sort({ createdAt: -1 }).limit(200).lean();
  const totals = new Map<string, number>();
  for (const entry of entries) {
    if (entry.type === "provider_net" || entry.type === "refund" || entry.type === "reversal") {
      totals.set(entry.currency, (totals.get(entry.currency) ?? 0) + entry.amountMinor);
    }
  }
  return res.json({ entries, totals: Array.from(totals, ([currency, amountMinor]) => ({ currency, amountMinor })), note: "Ledger totals are accounting records, not withdrawable balances. Payouts are not enabled." });
});

export default router;
