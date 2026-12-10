import "dotenv/config";
import mongoose from "mongoose";
import { OutboxMessage } from "../models/OutboxMessage.js";
import { decryptPrivateCode } from "../utils/secureCode.js";

type DeliveryEmail = { orderReference: string; listingTitle: string; deliveryUrl: string };

async function sendEmail(to: string, subject: string, payload: DeliveryEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) throw new Error("RESEND_API_KEY and EMAIL_FROM are required");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text: "Your purchase " + payload.orderReference + " is ready. Open this private delivery link within 24 hours: " + payload.deliveryUrl + ". If you did not make this purchase, contact support.",
      html: "<p>Your purchase <strong>" + payload.orderReference + "</strong> is ready.</p><p><a href=\"" + payload.deliveryUrl + "\">Open your private delivery</a></p><p>This link expires in 24 hours. Keep it private.</p>"
    })
  });
  if (!response.ok) throw new Error("Email provider returned HTTP " + response.status);
}

async function run() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is required");
  await mongoose.connect(process.env.MONGODB_URI);
  const staleLock = new Date(Date.now() - 5 * 60 * 1000);
  const message = await OutboxMessage.findOneAndUpdate(
    { status: { $in: ["pending", "processing"] }, nextAttemptAt: { $lte: new Date() }, $or: [{ lockedAt: null }, { lockedAt: { $lt: staleLock } }] },
    { $set: { status: "processing", lockedAt: new Date() }, $inc: { attempts: 1 } },
    { new: true, sort: { createdAt: 1 } }
  ).select("+encryptedPayload");
  if (!message) return;
  try {
    const payload = JSON.parse(decryptPrivateCode(message.encryptedPayload)) as DeliveryEmail;
    await sendEmail(message.recipient, message.subject, payload);
    message.status = "sent";
    message.sentAt = new Date();
    message.lockedAt = null;
    message.lastError = undefined;
    await message.save();
  } catch (error) {
    message.status = message.attempts >= 8 ? "failed" : "pending";
    message.lockedAt = null;
    message.nextAttemptAt = new Date(Date.now() + Math.min(6 * 60 * 60 * 1000, 30_000 * Math.pow(2, message.attempts - 1)));
    message.lastError = error instanceof Error ? error.message.slice(0, 300) : "Email delivery failed";
    await message.save();
    throw error;
  }
}

run().catch(error => { console.error("Email worker failed", error); process.exitCode = 1; }).finally(async () => { await mongoose.disconnect(); });
