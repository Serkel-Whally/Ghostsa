import "express-async-errors";
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import listingRoutes from "./routes/listings.js";
import adminRoutes from "./routes/admin.js";
import checkoutRoutes from "./routes/checkout.js";
import paymentRoutes from "./routes/payments.js";
import providerCommerceRoutes from "./routes/providerCommerce.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
const allowedOrigins = (process.env.FRONTEND_URL ?? "http://localhost:3000,http://localhost:3001").split(",").map(value => value.trim());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error("Origin not allowed by CORS"));
}, credentials: true }));
app.use("/api/payments/webhook", express.raw({ type: "application/json", limit: "64kb" }));
app.use(express.json({ limit: "32kb" }));
app.use(cookieParser());
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: "draft-7", legacyHeaders: false }));
app.use("/api/auth/login", rateLimit({ windowMs: 15 * 60_000, limit: 10, standardHeaders: "draft-7", legacyHeaders: false }));
app.use("/api/auth/register", rateLimit({ windowMs: 60 * 60_000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "ghostmarketplace-api", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" }));
app.use("/api/auth", authRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/provider-commerce", providerCommerceRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);

app.use((_req, res) => res.status(404).json({ error: "Route not found" }));
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : "Unexpected server error";
  if (message.includes("Origin not allowed")) return res.status(403).json({ error: "Origin not allowed" });
  return res.status(500).json({ error: "Internal server error" });
});

const port = Number(process.env.PORT ?? 4000);
async function start() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected");
  } else if (process.env.NODE_ENV === "production") {
    throw new Error("MONGODB_URI is required in production");
  } else {
    console.warn("MONGODB_URI is not set; database routes will not work until configured.");
  }
  app.listen(port, () => console.log(`GhostMarketplace API listening on ${port}`));
}
start().catch(error => { console.error("API startup failed", error); process.exit(1); });

export { app };
