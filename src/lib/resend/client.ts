import { Resend } from "resend";

type ResendConfig = {
  apiKey: string;
  from: string;
};

export function getResendConfig(): ResendConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    return null;
  }

  return { apiKey, from };
}

export function createResendClient(apiKey: string): Resend {
  return new Resend(apiKey);
}
