import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

export type AuthUser = { id: string; role: string };
declare global { namespace Express { interface Request { auth?: AuthUser } } }

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.header("authorization");
    const token = header?.startsWith("Bearer ") ? header.slice(7) : req.cookies?.ghost_session;
    if (!token) return res.status(401).json({ error: "Authentication required" });
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) return res.status(503).json({ error: "Authentication is not configured" });
    const payload = jwt.verify(token, secret, { issuer: "ghostmarketplace-api", audience: "ghostmarketplace" }) as jwt.JwtPayload;
    if (typeof payload.sub !== "string") return res.status(401).json({ error: "Invalid session" });
    const user = await User.findById(payload.sub).select("_id role status");
    if (!user || user.status !== "active") return res.status(401).json({ error: "Account unavailable" });
    req.auth = { id: user.id, role: user.role };
    next();
  } catch { return res.status(401).json({ error: "Invalid or expired session" }); }
}

export function allowRoles(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.auth || !roles.includes(req.auth.role)) return res.status(403).json({ error: "Insufficient permissions" });
    next();
  };
}
