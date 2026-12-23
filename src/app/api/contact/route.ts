import nodemailer from "nodemailer";
import { profile } from "@/data/profile";
import { parseContact } from "@/lib/contact";

export const runtime = "nodejs";
const inbox = profile.socials.Email.slice("mailto:".length).toLowerCase();

// Bound outgoing mail per server instance without storing visitors' details.
const attempts: number[] = [];
function reserveAttempt() {
  const now = Date.now();
  while (attempts.length && now - attempts[0] >= 60_000) attempts.shift();
  if (attempts.length >= 5) return false;
  attempts.push(now);
  return true;
}

export async function POST(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0].trim();
  if (type !== "application/json")
    return Response.json({ ok: false }, { status: 415 });
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return Response.json({ ok: false }, { status: 403 });
  if (Number(request.headers.get("content-length")) > 32_768)
    return Response.json({ ok: false }, { status: 413 });
  const result = parseContact(await request.json().catch(() => null));
  if (!result?.ok)
    return Response.json(
      { ok: false, errors: result?.errors },
      { status: 400 },
    );

  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!pass) return Response.json({ ok: false }, { status: 503 });
  if (!reserveAttempt())
    return Response.json(
      { ok: false },
      { status: 429, headers: { "Retry-After": "60" } },
    );

  const { name, email, topic, message } = result.data;
  try {
    const smtp = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: inbox, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const sent = await smtp.sendMail({
      from: { name: "Ilham’s Portfolio", address: inbox },
      to: inbox,
      replyTo: { name, address: email },
      subject: `[Portfolio] ${topic || "New message"} — ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic || "Not specified"}`,
        "",
        message,
      ].join("\n"),
    });
    if (sent.accepted.includes(inbox)) return Response.json({ ok: true });
  } catch {
    // Keep credentials, message content and SMTP details out of logs and responses.
  }
  return Response.json({ ok: false }, { status: 502 });
}
