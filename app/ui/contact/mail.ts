/**
 * [INPUT]: env RESEND_API_KEY, CONTACT_FROM, CONTACT_TO (RESEND_API_URL only for local tests)
 * [OUTPUT]: Enquiry, Attachment, parseEnquiry(raw), enquiryEmail(e, refs, board) -> { subject, html }, sendEmail(...)
 * [POS]: ui/contact server-only mail: checks what the browser sent, renders it and sends it through Resend's REST API (no npm package)
 * [PROTOCOL]: update this header when the shape changes
 */

export type Enquiry = { name: string; email: string; message: string };
export type Attachment = { filename: string; content: string }; // content is base64

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// One line, no control characters: the name goes into the subject.
const line = (v: unknown, max: number) => text(v, max * 2).replace(/[\s\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function parseEnquiry(form: FormData): Enquiry | null {
  const e = { name: line(form.get("name"), 120), email: line(form.get("email"), 254), message: text(form.get("message"), 4000) };
  const whole = String(form.get("email") ?? "").trim().length <= 254; // never cut an address into a different one
  return e.name && whole && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email) ? e : null;
}

export function enquiryEmail(e: Enquiry, refs: number, board: boolean) {
  const html = `
<div style="font-family:Helvetica,Arial,sans-serif;font-size:14px;color:#111;line-height:1.5">
  <p><b>${esc(e.name)}</b> · <a href="mailto:${esc(e.email)}">${esc(e.email)}</a></p>
  ${e.message ? `<p>${esc(e.message).replace(/\n/g, "<br>")}</p>` : `<p style="color:#777">No message.</p>`}
  <p><b>References:</b> ${refs ? `${refs} attached${board ? " (moodboard.jpg shows their arrangement)" : ""}` : "none"}</p>
  <p style="color:#777">Reply to this email to answer ${esc(e.name)} directly.</p>
</div>`;
  return { subject: `New enquiry · ${e.name}`, html };
}

export async function sendEmail(mail: { subject: string; html: string; replyTo: string; attachments: Attachment[] }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("Email is not set up yet");
  const res = await fetch(process.env.RESEND_API_URL || "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "PLOTO <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO || "contact@plotodesign.com"],
      reply_to: mail.replyTo,
      subject: mail.subject,
      html: mail.html,
      attachments: mail.attachments,
    }),
  });
  if (!res.ok) throw new Error(`Email failed (${res.status}): ${await res.text()}`);
}
