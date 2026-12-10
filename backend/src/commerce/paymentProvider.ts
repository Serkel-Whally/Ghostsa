export type VerifiedPayment = {
  eventId: string;
  providerReference: string;
  orderReference: string;
  amountMinor: number;
  currency: string;
  status: "success" | "failed";
};

export interface PaymentProvider {
  readonly name: string;
  createCheckout(input: {
    orderReference: string;
    amountMinor: number;
    currency: string;
    buyerEmail: string;
    returnUrl: string;
  }): Promise<{ checkoutUrl: string; providerReference: string }>;
  verifyWebhook(rawBody: Buffer, headers: Record<string, string | string[] | undefined>): Promise<VerifiedPayment>;
}

/**
 * Deliberately no default implementation: gateway signatures and marketplace
 * approval are provider-specific. Register an approved provider adapter before
 * enabling checkout or accepting webhooks.
 */
let activeProvider: PaymentProvider | null = null;
export function registerPaymentProvider(provider: PaymentProvider) {
  activeProvider = provider;
}
export function getPaymentProvider() {
  return activeProvider;
}
