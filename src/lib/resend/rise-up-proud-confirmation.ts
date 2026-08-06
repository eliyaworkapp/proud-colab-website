import { splitFullName } from "@/lib/split-full-name";
import { createResendClient, getResendConfig } from "@/lib/resend/client";

const SUBJECT = "You're in! Proud Rise Up, August 25th 🎉";
const LOGO_URL = "https://www.proudcolab.com/img/logo.png";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildTextBody(firstName: string): string {
  return `Hi ${firstName},

Congratulations 🥳
You're officially signed up for Rise Up Proud on August 25th!!

It's our free, one day programme with Proud's Stewardess of transformation and Growth, Lucy Vittrup. She has over 25 years of experience in transforming lives, a Ted-X speaker. She's amazing!!

We are excited to be a part of your personal and professional transformation journey.
And to provide a space to reconnect with your potential and like minded community.

Save the date, and get ready to show up as your full self.

What to expect:
- Foundational coaching tools you can use immediately
- A community that understands your struggles and is accepting
- Conversations that go beyond the usual corporate script

We'll send you the link and full details closer to the date.
Until then, welcome to Proud Co.Lab.

We are excited to see you SOON! And Proud of you for showing up for yourself.

Love,
Kayleb 🌻
Founder, Proud Co.Lab`;
}

function buildHtmlBody(firstName: string): string {
  const safeName = escapeHtml(firstName);

  return `<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; font-family: Georgia, 'Times New Roman', serif; font-size: 16px; line-height: 1.6; color: #213C50;">
    <div style="max-width: 560px; margin: 0 auto; padding: 32px 24px;">
      <div style="margin-bottom: 28px;">
        <img src="${LOGO_URL}" alt="Proud Co.Lab" width="160" style="display:block; width:160px; height:auto; border:0;" />
      </div>
      <p>Hi ${safeName},</p>
      <p>Congratulations 🥳<br />
      You're officially signed up for Rise Up Proud on August 25th!!</p>
      <p>It's our free, one day programme with Proud's Stewardess of transformation and Growth, Lucy Vittrup. She has over 25 years of experience in transforming lives, a Ted-X speaker. She's amazing!!</p>
      <p>We are excited to be a part of your personal and professional transformation journey.<br />
      And to provide a space to reconnect with your potential and like minded community.</p>
      <p>Save the date, and get ready to show up as your full self.</p>
      <p><strong>What to expect:</strong></p>
      <ul>
        <li>Foundational coaching tools you can use immediately</li>
        <li>A community that understands your struggles and is accepting</li>
        <li>Conversations that go beyond the usual corporate script</li>
      </ul>
      <p>We'll send you the link and full details closer to the date.<br />
      Until then, welcome to Proud Co.Lab.</p>
      <p>We are excited to see you SOON! And Proud of you for showing up for yourself.</p>
      <p>Love,<br />
      Kayleb 🌻<br />
      Founder, Proud Co.Lab</p>
    </div>
  </body>
</html>`;
}

export async function sendRiseUpProudConfirmationEmail(input: {
  email: string;
  name: string;
}): Promise<{ ok: true } | { ok: false; reason: "config" | "resend" }> {
  const config = getResendConfig();
  if (!config) {
    return { ok: false, reason: "config" };
  }

  const { firstName } = splitFullName(input.name);
  const greetingName = firstName || "there";

  const resend = createResendClient(config.apiKey);
  const { error } = await resend.emails.send({
    from: config.from,
    to: input.email,
    subject: SUBJECT,
    text: buildTextBody(greetingName),
    html: buildHtmlBody(greetingName),
  });

  if (error) {
    console.error("[resend] Rise Up Proud confirmation failed:", error);
    return { ok: false, reason: "resend" };
  }

  return { ok: true };
}
