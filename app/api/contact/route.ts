/**
 * [INPUT]: ui/contact mail (parseEnquiry, enquiryEmail, sendEmail)
 * [OUTPUT]: POST /api/contact, multipart: name, email, message, refs (images), board (image), website (honeypot)
 * [POS]: api route behind the Contact form; checks sizes and fields, then mails contact@plotodesign.com
 * [PROTOCOL]: update this header when the shape changes
 */
import { type Attachment, enquiryEmail, parseEnquiry, sendEmail } from "../../ui/contact/mail";

const MAX_BYTES = 4_400_000;
const MAX_FILES = 13; // 12 references + the board

const fail = (error: string, status: number) => Response.json({ error }, { status });

type Refusal = { error: string; status: number };

async function attachmentsOf(form: FormData): Promise<Attachment[] | Refusal> {
  const files = [...form.getAll("refs"), form.get("board")].filter((f): f is File => f instanceof File);
  const bytes = files.reduce((t, f) => t + f.size, 0);
  if (files.length > MAX_FILES || bytes > MAX_BYTES) return { error: "References must be about 4 MB in all", status: 413 };
  if (files.some((f) => !f.type.startsWith("image/"))) return { error: "References must be images", status: 415 };
  return Promise.all(files.map(async (f) => ({
    filename: f.name.replace(/[^\w.\-]/g, "_").slice(0, 80),
    content: Buffer.from(await f.arrayBuffer()).toString("base64"),
  })));
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return fail("Bad request", 400);
  if (form.get("website")) return Response.json({ ok: true }); // bots fill the hidden field

  const enquiry = parseEnquiry(form);
  if (!enquiry) return fail("Please fill in your name and a valid email", 400);
  const attachments = await attachmentsOf(form);
  if (!Array.isArray(attachments)) return fail(attachments.error, attachments.status);

  const refs = form.getAll("refs").filter((f) => f instanceof File).length;
  const board = form.get("board") instanceof File;
  try {
    await sendEmail({ ...enquiryEmail(enquiry, refs, board), replyTo: enquiry.email, attachments });
  } catch (err) {
    console.error("[contact]", err);
    return fail("Could not send right now", 502);
  }
  return Response.json({ ok: true });
}
