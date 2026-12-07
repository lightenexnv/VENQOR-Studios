import { NextResponse } from "next/server";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LOGO_URL = "https://www.venqor.online/assets/brand/favicon.png";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEmailLayout(opts: { eyebrow: string; bodyHtml: string }): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VENQOR Studios</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1a1a1a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;width:100%;margin:0;padding:24px 12px;">
    <tr>
      <td align="center" style="padding:0;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e5e5e5;">
          <!-- Compact Dark Hero Header -->
          <tr>
            <td style="background-color:#111111;background-image:linear-gradient(135deg,#09090b 0%,#1a1a1a 60%,#111111 100%);padding:28px 32px;height:132px;vertical-align:middle;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="vertical-align:middle;width:52px;">
                    <img src="${LOGO_URL}" width="42" height="42" alt="VENQOR Studios" style="display:block;width:42px;height:42px;border-radius:10px;border:1px solid #27272a;" />
                  </td>
                  <td style="vertical-align:middle;padding-left:14px;">
                    <div style="font-family:'Space Mono',ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:20px;line-height:24px;font-weight:700;letter-spacing:0.14em;color:#ffffff;text-transform:uppercase;">
                      VENQOR <span style="font-weight:400;color:#d4d4d8;">Studios</span>
                    </div>
                    <div style="margin-top:6px;font-family:'Space Mono',ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;line-height:14px;letter-spacing:0.12em;color:#a1a1aa;text-transform:uppercase;">
                      ${escapeHtml(opts.eyebrow)}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Main Body -->
          <tr>
            <td style="padding:32px;background-color:#ffffff;color:#1a1a1a;font-size:15px;line-height:1.65;">
              ${opts.bodyHtml}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="padding:16px 32px;background-color:#f4f4f4;border-top:1px solid #e5e5e5;font-size:12px;line-height:18px;color:#666666;">
              VENQOR Studios &middot; <a href="https://www.venqor.online" style="color:#1a1a1a;text-decoration:none;">www.venqor.online</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendBrevoEmail(
  apiKey: string,
  payload: {
    sender: { name: string; email: string };
    to: { email: string; name?: string }[];
    replyTo?: { email: string; name?: string };
    subject: string;
    htmlContent: string;
    textContent: string;
  }
): Promise<boolean> {
  const res = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify(payload),
  });
  return res.ok;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Please fill in your email and project details." },
        { status: 400 }
      );
    }

    // Honeypot trap
    if (body.botcheck) {
      return NextResponse.json({ ok: true, message: "Sent" });
    }

    const rawName = typeof body.name === "string" ? body.name.trim() : "";
    const rawEmail = typeof body.email === "string" ? body.email.trim() : "";
    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

    if (!EMAIL_RE.test(rawEmail) || rawMessage.length === 0) {
      return NextResponse.json(
        { ok: false, message: "Please provide a valid email address and message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          message: "Unable to send your message right now. Please try again later.",
        },
        { status: 503 }
      );
    }

    const senderEmail = process.env.BREVO_SENDER_EMAIL || "contact@venqor.online";
    const senderName = process.env.BREVO_SENDER_NAME || "VENQOR Studios";
    const ownerEmail = process.env.BREVO_OWNER_EMAIL || "venqorstudios@gmail.com";

    const displayName = rawName || rawEmail;
    const extraEntries = Object.entries(body).filter(
      ([k, v]) => !["name", "email", "message", "botcheck"].includes(k) && typeof v === "string" && v.trim().length > 0
    );

    const extraText = extraEntries.map(([k, v]) => `${k}: ${String(v).trim()}`).join("\n");
    const extraHtml = extraEntries
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 0;border-top:1px solid #eeeeee;"><strong>${escapeHtml(k)}:</strong> ${escapeHtml(String(v).trim())}</td></tr>`
      )
      .join("");

    const ownerBodyHtml = `
      <h2 style="margin:0 0 16px;font-size:18px;line-height:24px;color:#111111;">New Project Inquiry</h2>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:8px 0;"><strong>Name:</strong> ${escapeHtml(rawName || "(not provided)")}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;border-top:1px solid #eeeeee;"><strong>Email:</strong> <a href="mailto:${escapeHtml(rawEmail)}" style="color:#111111;">${escapeHtml(rawEmail)}</a></td>
        </tr>
        <tr>
          <td style="padding:12px 0 4px;border-top:1px solid #eeeeee;">
            <strong>Message:</strong><br/>
            <div style="margin-top:8px;padding:14px 16px;background-color:#f4f4f4;border-radius:8px;color:#1a1a1a;">
              ${escapeHtml(rawMessage).replace(/\n/g, "<br/>")}
            </div>
          </td>
        </tr>
        ${extraHtml}
      </table>
    `;

    const ownerSent = await sendBrevoEmail(apiKey, {
      sender: { name: senderName, email: senderEmail },
      to: [{ email: ownerEmail, name: senderName }],
      replyTo: { email: rawEmail, name: displayName },
      subject: `New project inquiry — ${displayName}`,
      textContent: [
        "New inquiry from venqor.online contact form:",
        "",
        `Name: ${rawName || "(not provided)"}`,
        `Email: ${rawEmail}`,
        `Message:\n${rawMessage}`,
        extraText ? `\nAdditional Details:\n${extraText}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
      htmlContent: renderEmailLayout({
        eyebrow: "New Website Inquiry",
        bodyHtml: ownerBodyHtml,
      }),
    });

    if (!ownerSent) {
      return NextResponse.json(
        {
          ok: false,
          message: "We couldn't send your message right now. Please try again in a moment.",
        },
        { status: 502 }
      );
    }

    const greetingName = rawName || "there";
    const visitorBodyHtml = `
      <p style="margin:0 0 16px;">Hi ${escapeHtml(greetingName)},</p>
      <p style="margin:0 0 16px;">Thank you for reaching out to <strong>VENQOR Studios</strong>. Your inquiry has reached our team, and we&apos;re reviewing your message now.</p>
      <p style="margin:0 0 24px;">You&apos;ll hear back from us soon with next steps.</p>
      <p style="margin:0;">Warm regards,<br/><strong>VENQOR Studios</strong><br/><a href="https://www.venqor.online" style="color:#111111;">www.venqor.online</a></p>
    `;

    await sendBrevoEmail(apiKey, {
      sender: { name: senderName, email: senderEmail },
      to: [{ email: rawEmail, name: displayName }],
      replyTo: { email: ownerEmail, name: senderName },
      subject: "We received your inquiry — VENQOR Studios",
      textContent: [
        `Hi ${greetingName},`,
        "",
        "Thank you for reaching out to VENQOR Studios. Your inquiry has reached our team, and we're reviewing your message now.",
        "You'll hear back from us soon with next steps.",
        "",
        "Warm regards,",
        "VENQOR Studios",
        "https://www.venqor.online",
      ].join("\n"),
      htmlContent: renderEmailLayout({
        eyebrow: "Inquiry Confirmation",
        bodyHtml: visitorBodyHtml,
      }),
    });

    return NextResponse.json({ ok: true, message: "Inquiry sent." });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while sending your message. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
