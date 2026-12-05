"use client";
/**
 * [INPUT]: compress (snapshot, LIMIT), Moodboard (bytesOf), contact.module.css
 * [OUTPUT]: <ContactForm> reference board (left) + brief: name, email, note, Send (right)
 * [POS]: ui/contact entry, rendered inside Sections <Contact>; posts to /api/contact
 * [PROTOCOL]: update this header when the shape changes
 */
import { useState, type FormEvent } from "react";
import { LIMIT, snapshot } from "./compress";
import { bytesOf, Moodboard, type Piece } from "./Moodboard";
import css from "./contact.module.css";

type Status = "idle" | "sending" | "sent" | "error";
type Fields = { name: string; email: string; message: string; website: string }; // website: honeypot

async function send(fields: Fields, pieces: Piece[]) {
  const body = new FormData();
  Object.entries(fields).forEach(([k, v]) => body.set(k, v));
  pieces.forEach((p, i) => body.append("refs", p.blob, `${String(i + 1).padStart(2, "0")}-${p.name.replace(/\.\w+$/, "")}.jpg`));
  const board = await snapshot(pieces, LIMIT.bytes - bytesOf(pieces));
  if (board) body.set("board", board, "moodboard.jpg");
  const res = await fetch("/api/contact", { method: "POST", body });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Could not send");
}

export function ContactForm() {
  const [f, setF] = useState<Fields>({ name: "", email: "", message: "", website: "" });
  const [pieces, setPieces] = useState<Piece[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const set = (patch: Partial<Fields>) => setF((old) => ({ ...old, ...patch }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await send(f, pieces);
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send");
      setStatus("error");
    }
  };

  if (status === "sent") return <p className={css.thanks}>Thank you, {f.name}. We will reply to {f.email} within 48 hours.</p>;

  return (
    <form className={css.form} onSubmit={submit}>
      <div className={css.canvas}>
        <Moodboard pieces={pieces} setPieces={setPieces} busy={busy || status === "sending"} setBusy={setBusy} />
      </div>
      <div className={css.details}>
        <span className="label muted">Your brief</span>
        <input required pattern=".*\S.*" aria-label="Name" placeholder="Name" value={f.name} onChange={(e) => set({ name: e.target.value })} />
        <input required type="email" pattern="[^\s@]+@[^\s@]+\.[^\s@]+" aria-label="Email" placeholder="Email"
          value={f.email} onChange={(e) => set({ email: e.target.value })} />
        <textarea aria-label="Anything else" rows={6} placeholder="Anything else: what you need, timeline, links" value={f.message}
          onChange={(e) => set({ message: e.target.value })} />
        <input className={css.trap} tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={(e) => set({ website: e.target.value })} />
        <div className={css.foot}>
          <span className={css.hint}>{status === "error" ? `${error}. You can also write to us directly.` : busy ? "Adding images…" : "We reply within 48 hours."}</span>
          <button type="submit" className={css.send} disabled={status === "sending" || busy}>{status === "sending" ? "Sending…" : "Send"}</button>
        </div>
      </div>
    </form>
  );
}
