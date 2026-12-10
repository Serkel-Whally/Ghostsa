import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { User } from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128)
});
const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1).max(128) });

function issueToken(user: { id: string; role: string }) {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");
  return jwt.sign({ role: user.role }, secret, { subject: user.id, expiresIn: "2h", issuer: "ghostmarketplace-api", audience: "ghostmarketplace" });
}

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid registration details", details: parsed.error.flatten().fieldErrors });
  try {
    const email = parsed.data.email.toLowerCase();
    if (await User.exists({ email })) return res.status(409).json({ error: "An account with this email already exists" });
    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const user = await User.create({ name: parsed.data.name, email, passwordHash, role: "buyer" });
    res.cookie("ghost_session", issueToken(user), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 2 * 60 * 60 * 1000, path: "/" });
    return res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    if (error instanceof Error && error.message.includes("JWT_SECRET")) return res.status(503).json({ error: "Authentication is not configured" });
    return res.status(500).json({ error: "Unable to create account" });
  }
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Invalid login details" });
  const user = await User.findOne({ email: parsed.data.email.toLowerCase() }).select("+passwordHash");
  if (!user || user.status !== "active" || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) return res.status(401).json({ error: "Email or password is incorrect" });
  try {
    res.cookie("ghost_session", issueToken(user), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 2 * 60 * 60 * 1000, path: "/" });
    return res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch { return res.status(503).json({ error: "Authentication is not configured" }); }
});

router.post("/logout", (_req, res) => { res.clearCookie("ghost_session", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/" }); return res.json({ success: true }); });

router.get("/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.auth!.id).select("name email role status providerVerification createdAt");
  if (!user) return res.status(404).json({ error: "Account not found" });
  return res.json({ user });
});

router.post("/become-provider", requireAuth, async (req, res) => {
  const user = await User.findByIdAndUpdate(req.auth!.id, { role: "provider", providerVerification: "pending" }, { new: true }).select("name email role providerVerification");
  return res.json({ user, message: "Provider profile created. Verification is still pending." });
});

export default router;
