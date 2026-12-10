import { encryptPrivateCode } from "../utils/secureCode.js";
import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { Listing } from "../models/Listing.js";
import { requireAuth, allowRoles } from "../middleware/auth.js";

const router = Router();
const listingSchema = z.object({
  title: z.string().trim().min(5).max(100),
  description: z.string().trim().min(20).max(3000),
  sport: z.string().trim().min(2).max(60),
  eventName: z.string().trim().max(120).optional(),
  eventAt: z.string().datetime().optional(),
  type: z.enum(["free", "paid"]),
  priceMinor: z.number().int().min(0).max(100000000).optional(),
  currency: z.string().length(3).default("GHS"),
  privateCode: z.string().trim().min(2).max(2000),
  expiresAt: z.string().datetime().optional()
}).superRefine((data, ctx) => {
  if (data.type === "paid" && (!data.priceMinor || data.priceMinor < 1)) ctx.addIssue({ code: "custom", path: ["priceMinor"], message: "Paid listings require a positive price" });
  if (data.type === "free" && (data.priceMinor ?? 0) !== 0) ctx.addIssue({ code: "custom", path: ["priceMinor"], message: "Free listings cannot have a price" });
});

router.get("/", async (req, res) => {
  const page = Math.max(1, Math.min(1000, Number(req.query.page) || 1));
  const limit = Math.max(1, Math.min(30, Number(req.query.limit) || 12));
  const filter: Record<string, unknown> = { status: "approved", ...(req.query.type === "free" || req.query.type === "paid" ? { type: req.query.type } : {}) };
  if (typeof req.query.sport === "string" && req.query.sport.length <= 60) filter.sport = req.query.sport;
  if (typeof req.query.q === "string" && req.query.q.trim().length >= 2 && req.query.q.length <= 80) filter.$text = { $search: req.query.q.trim() };
  const [items, total] = await Promise.all([
    Listing.find(filter).select("-privateCode -moderationNote").populate("providerId", "name").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Listing.countDocuments(filter)
  ]);
  return res.json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});

router.get("/provider/mine", requireAuth, allowRoles("provider", "admin"), async (req, res) => {
  const listings = await Listing.find({ providerId: req.auth!.id }).select("-privateCode").sort({ createdAt: -1 }).lean();
  return res.json({ items: listings });
});

router.get("/:slug", async (req, res) => {
  const item = await Listing.findOne({ slug: req.params.slug, status: "approved" }).select("-privateCode -moderationNote").populate("providerId", "name").lean();
  if (!item) return res.status(404).json({ error: "Listing not found" });
  return res.json({ listing: item });
});

router.post("/", requireAuth, allowRoles("provider", "admin"), async (req, res) => {
  const parsed = listingSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid listing", details: parsed.error.flatten().fieldErrors });
  const data = parsed.data;
  const slug = `${data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70)}-${randomUUID().slice(0, 8)}`;
  const listing = await Listing.create({
    ...data, privateCode: encryptPrivateCode(data.privateCode), slug, providerId: req.auth!.id,
    eventAt: data.eventAt ? new Date(data.eventAt) : undefined,
    expiresAt: data.expiresAt ? new Date(data.expiresAt) : undefined,
    status: "draft", currency: data.currency.toUpperCase()
  });
  return res.status(201).json({ listing: { id: listing.id, slug: listing.slug, title: listing.title, type: listing.type, status: listing.status }, message: "Draft saved. Submit it for moderation before it appears publicly." });
});

router.post("/:id/submit", requireAuth, allowRoles("provider", "admin"), async (req, res) => {
  const listing = await Listing.findOne({ _id: req.params.id, providerId: req.auth!.id });
  if (!listing) return res.status(404).json({ error: "Listing not found" });
  if (listing.status !== "draft" && listing.status !== "rejected") return res.status(409).json({ error: "Only drafts or rejected listings can be resubmitted" });
  listing.status = "pending_review";
  listing.moderationNote = undefined;
  await listing.save();
  return res.json({ listing: { id: listing.id, status: listing.status } });
});

export default router;
