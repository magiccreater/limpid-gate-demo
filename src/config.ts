export const DEFAULT_CURRENCY = "USD";

function readEnv(name: string): string {
  const proc = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
  return proc?.env?.[name] ?? "";
}

export const billingConfig = {
  currency: DEFAULT_CURRENCY,
  awsAccessKeyId: readEnv("BILLING_AWS_ACCESS_KEY_ID"),
};
