import { splitFullName } from "@/lib/split-full-name";
import { createResendClient, getResendConfig } from "@/lib/resend/client";

const SUBJECT = "You're in! Proud Rise Up, August 25th 🎉";
const LOGO_URL = "https://www.proudcolab.com/img/logo.png";
const FLOWER_URL = "https://www.proudcolab.com/img/proud-leadership-coaching.png";

const EMAIL_FONT =
  "Arial, Helvetica, 'Helvetica Neue', sans-serif";
const BODY_COLOR = "#213C50";
const PARAGRAPH_STYLE = `margin:0 0 20px; font-family:${EMAIL_FONT}; font-size:16px; line-height:1.55; color:${BODY_COLOR};`;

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
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body style="margin:0; padding:0; background-color:#ffffff; font-family:${EMAIL_FONT}; font-size:16px; line-height:1.55; color:${BODY_COLOR};">
    <div style="max-width:560px; margin:0 auto; padding:40px 24px 48px;">
      <div style="margin-bottom:32px;">
        <img src="${LOGO_URL}" alt="Proud Co.Lab" width="160" style="display:block; width:160px; max-width:100%; height:auto; border:0;" />
      </div>

      <p style="${PARAGRAPH_STYLE}">Hi ${safeName},</p>

      <p style="${PARAGRAPH_STYLE} margin-bottom:24px;"><strong>Congratulations 🥳</strong></p>

      <p style="${PARAGRAPH_STYLE}">You're officially signed up for Rise Up Proud on August 25th!!</p>

      <p style="${PARAGRAPH_STYLE} margin-bottom:28px;">It's our free, one day programme with Proud's Stewardess of transformation and Growth, Lucy Vittrup. She has over 25 years of experience in transforming lives, a Ted-X speaker. She's amazing!!</p>

      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:28px;">
        <tr>
          <td style="vertical-align:top; padding-right:20px; font-family:${EMAIL_FONT}; font-size:16px; line-height:1.55; color:${BODY_COLOR};">
            <p style="margin:0 0 20px;">We are excited to be a part of your personal and professional transformation journey.</p>
            <p style="margin:0 0 20px;">And to provide a space to reconnect with your potential and like minded community.</p>
            <p style="margin:0;">Save the date, and get ready to show up as your full self.</p>
          </td>
          <td style="vertical-align:top; width:110px; text-align:right;">
            <img src="${FLOWER_URL}" alt="" width="110" height="auto" style="display:block; width:110px; max-width:110px; height:auto; border:0;" aria-hidden="true" />
          </td>
        </tr>
      </table>

      <p style="${PARAGRAPH_STYLE} margin-bottom:12px;"><strong>What to expect:</strong></p>
      <ul style="margin:0 0 28px; padding-left:22px; font-family:${EMAIL_FONT}; font-size:16px; line-height:1.55; color:${BODY_COLOR};">
        <li style="margin-bottom:10px;">Foundational coaching tools you can use immediately</li>
        <li style="margin-bottom:10px;">A community that understands your struggles and is accepting</li>
        <li style="margin-bottom:0;">Conversations that go beyond the usual corporate script</li>
      </ul>

      <p style="${PARAGRAPH_STYLE}">We'll send you the link and full details closer to the date.<br />
      Until then, welcome to Proud Co.Lab.</p>

      <p style="${PARAGRAPH_STYLE}"><strong>We are excited to see you SOON!</strong> And Proud of you for showing up for yourself.</p>

      <p style="margin:0; font-family:${EMAIL_FONT}; font-size:16px; line-height:1.55; color:${BODY_COLOR};">
        Love,<br />
        Kayleb 🌻<br />
        Founder, Proud Co.Lab
      </p>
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
