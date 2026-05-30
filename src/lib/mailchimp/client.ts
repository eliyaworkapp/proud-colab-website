import { createHash } from "crypto";

type MailchimpConfig = {
  apiKey: string;
  serverPrefix: string;
  audienceId: string;
};

export function getMailchimpConfig(): MailchimpConfig | null {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const serverPrefix = process.env.MAILCHIMP_SERVER_PREFIX;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!apiKey || !serverPrefix || !audienceId) {
    return null;
  }

  return { apiKey, serverPrefix, audienceId };
}

export function subscriberHash(email: string): string {
  return createHash("md5").update(email.trim().toLowerCase()).digest("hex");
}

export async function mailchimpRequest<T>(
  config: MailchimpConfig,
  path: string,
  init: RequestInit = {}
): Promise<{ ok: true; data: T } | { ok: false; status: number; body: unknown }> {
  const url = `https://${config.serverPrefix}.api.mailchimp.com/3.0${path}`;
  const auth = Buffer.from(`anystring:${config.apiKey}`).toString("base64");

  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  const text = await response.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      body = text;
    }
  }

  if (!response.ok) {
    return { ok: false, status: response.status, body };
  }

  return { ok: true, data: body as T };
}
