import type { VerifiedPayment } from "./paymentProvider.js";

export type ExpectedPayment = {
  reference: string;
  amountMinor: number;
  currency: string;
  status: string;
};

export function validateVerifiedPayment(expected: ExpectedPayment, payment: VerifiedPayment): string | null {
  if (payment.status !== "success") return "Payment was not successful";
  if (payment.orderReference !== expected.reference) return "Order reference mismatch";
  if (payment.amountMinor !== expected.amountMinor) return "Payment amount mismatch";
  if (payment.currency.toUpperCase() !== expected.currency.toUpperCase()) return "Payment currency mismatch";
  if (expected.status !== "pending_payment" && expected.status !== "payment_processing") return "Order is not awaiting payment";
  if (!payment.eventId || !payment.providerReference) return "Payment event identifiers are missing";
  return null;
}
