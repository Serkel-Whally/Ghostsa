import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../models/User.js";

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email || !process.env.MONGODB_URI) throw new Error("Usage: npm run admin:promote -- email@example.com (with MONGODB_URI configured)");
  await mongoose.connect(process.env.MONGODB_URI);
  const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true }).select("email role");
  if (!user) throw new Error("No registered account found for that email. Register the account first.");
  console.log(`Promoted ${user.email} to ${user.role}. Keep this operation private and enable MFA before production.`);
  await mongoose.disconnect();
}
main().catch(async error => { console.error(error); await mongoose.disconnect().catch(()=>{}); process.exit(1); });
