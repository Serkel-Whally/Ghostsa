import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL?.split(",") ?? ["http://localhost:3000"], credentials: true }));
app.use(express.json({ limit: "32kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: "draft-7", legacyHeaders: false }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "ghostmarketplace-api" }));

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`GhostMarketplace API listening on ${port}`));
