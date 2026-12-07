import { NextResponse } from "next/server";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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
      .map(([k, v]) => `<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(String(v).trim())}</p>`)
      .join("");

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
      htmlContent: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111; line-height: 1.6;">
          <h2 style="margin: 0 0 16px;">New Project Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(rawName || "(not provided)")}</p>
          <p><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
          <p><strong>Message:</strong><br/>${escapeHtml(rawMessage).replace(/\n/g, "<br/>")}</p>
          ${extraHtml}
        </div>
      `,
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
      htmlContent: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111; line-height: 1.65; max-width: 560px;">
          <p>Hi ${escapeHtml(greetingName)},</p>
          <p>Thank you for reaching out to <strong>VENQOR Studios</strong>. Your inquiry has reached our team, and we&apos;re reviewing your message now.</p>
          <p>You&apos;ll hear back from us soon with next steps.</p>
          <p style="margin-top: 24px;">Warm regards,<br/><strong>VENQOR Studios</strong><br/><a href="https://www.venqor.online" style="color: #111;">www.venqor.online</a></p>
        </div>
      `,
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
