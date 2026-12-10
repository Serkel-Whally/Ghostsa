import { strict as assert } from "node:assert";
import { test } from "node:test";
import { validateVerifiedPayment } from "./paymentValidation.js";
import type { VerifiedPayment } from "./paymentProvider.js";

const expected = { reference: "GHOST-ABC123", amountMinor: 2500, currency: "GHS", status: "payment_processing" };
const payment: VerifiedPayment = { eventId: "evt-1", providerReference: "pay-1", orderReference: "GHOST-ABC123", amountMinor: 2500, currency: "GHS", status: "success" };

test("accepts a verified payment matching the immutable order snapshot", () => {
  assert.equal(validateVerifiedPayment(expected, payment), null);
});

test("rejects amount, currency, reference and state mismatches", () => {
  assert.match(validateVerifiedPayment(expected, { ...payment, amountMinor: 2499 }) ?? "", /amount/);
  assert.match(validateVerifiedPayment(expected, { ...payment, currency: "USD" }) ?? "", /currency/);
  assert.match(validateVerifiedPayment(expected, { ...payment, orderReference: "GHOST-OTHER" }) ?? "", /reference/);
  assert.match(validateVerifiedPayment({ ...expected, status: "cancelled" }, payment) ?? "", /awaiting payment/);
});

test("rejects unsuccessful and incomplete payment events", () => {
  assert.match(validateVerifiedPayment(expected, { ...payment, status: "failed" }) ?? "", /not successful/);
  assert.match(validateVerifiedPayment(expected, { ...payment, eventId: "" }) ?? "", /identifiers/);
});
