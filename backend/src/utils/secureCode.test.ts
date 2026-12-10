import { strict as assert } from "node:assert";
import { test } from "node:test";
import { decryptPrivateCode, encryptPrivateCode } from "./secureCode.js";

process.env.CODE_ENCRYPTION_KEY = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

test("private listing code encrypts and decrypts without changing content", () => {
  const secret = "sample-private-code-42";
  const encrypted = encryptPrivateCode(secret);
  assert.notEqual(encrypted, secret);
  assert.equal(decryptPrivateCode(encrypted), secret);
});

test("private listing encryption uses a fresh nonce", () => {
  const first = encryptPrivateCode("same-content");
  const second = encryptPrivateCode("same-content");
  assert.notEqual(first, second);
  assert.equal(decryptPrivateCode(first), "same-content");
  assert.equal(decryptPrivateCode(second), "same-content");
});
