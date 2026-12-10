import { Router } from "express";
import { z } from "zod";
import { Listing } from "../models/Listing.js";
import { User } from "../models/User.js";
import { AuditLog } from "../models/AuditLog.js";
import { requireAuth, allowRoles } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, allowRoles("admin", "moderator"));

router.get("/overview", async (_req, res) => {
  const [users, providers, pendingListings, approvedListings] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: "provider" }),
    Listing.countDocuments({ status: "pending_review" }), Listing.countDocuments({ status: "approved" })
  ]);
  return res.json({ metrics: { users, providers, pendingListings, approvedListings } });
});

router.get("/listings", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : "pending_review";
  const allowed = ["draft", "pending_review", "approved", "rejected", "suspended"];
  if (!allowed.includes(status)) return res.status(400).json({ error: "Invalid status filter" });
  const items = await Listing.find({ status }).select("-privateCode").populate("providerId", "name email").sort({ createdAt: 1 }).limit(100).lean();
  return res.json({ items });
});

router.patch("/listings/:id/moderation", async (req, res) => {
  const parsed = z.object({ decision: z.enum(["approve", "reject", "suspend"]), note: z.string().trim().max(500).optional() }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid moderation decision" });
  const status = { approve: "approved", reject: "rejected", suspend: "suspended" }[parsed.data.decision];
  const listing = await Listing.findByIdAndUpdate(req.params.id, { status, moderationNote: parsed.data.note }, { new: true }).select("-privateCode");
  if (!listing) return res.status(404).json({ error: "Listing not found" });
  await AuditLog.create({ actorId: req.auth!.id, action: `listing.${parsed.data.decision}`, targetType: "listing", targetId: listing.id, metadata: { note: parsed.data.note ?? null }, ipAddress: req.ip });
  return res.json({ listing: { id: listing.id, status: listing.status, moderationNote: listing.moderationNote } });
});

router.get("/audit-logs", async (req, res) => {
  const page = Math.max(1, Math.min(100, Number(req.query.page) || 1));
  const items = await AuditLog.find().populate("actorId", "name email").sort({ createdAt: -1 }).skip((page - 1) * 50).limit(50).lean();
  const total = await AuditLog.countDocuments();
  return res.json({ items, pagination: { page, limit: 50, total } });
});

router.get("/users", async (_req, res) => {
  const users = await User.find().select("name email role status providerVerification createdAt").sort({ createdAt: -1 }).limit(100).lean();
  return res.json({ items: users });
});

export default router;
