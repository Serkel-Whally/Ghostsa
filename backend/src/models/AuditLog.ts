import { Schema, model, models } from "mongoose";
const auditLogSchema = new Schema({
  actorId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
  action: { type: String, required: true, maxlength: 100 },
  targetType: { type: String, required: true, maxlength: 60 },
  targetId: { type: String, required: true, maxlength: 100 },
  metadata: { type: Schema.Types.Mixed, default: {} },
  ipAddress: { type: String, maxlength: 64 }
}, { timestamps: true, versionKey: false });
export const AuditLog = models.AuditLog || model("AuditLog", auditLogSchema);
