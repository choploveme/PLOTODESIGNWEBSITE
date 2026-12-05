"use client";
/**
 * [INPUT]: compress (shrink, LIMIT), contact.module.css
 * [OUTPUT]: <Moodboard pieces setPieces busy setBusy>, Piece, release, bytesOf, SNAPSHOT_RESERVE
 * [POS]: ui/contact optional reference board: drop images, drag to arrange, corner to resize, drag the empty board to pan
 * [PROTOCOL]: update this header when the shape changes
 */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { LIMIT, shrink } from "./compress";
import css from "./contact.module.css";

export type Piece = {
  id: string; name: string; url: string; blob: Blob; bitmap: ImageBitmap;
  x: number; y: number; w: number; h: number; z: number; // z: stacking order, highest on top
};

type Box = { x: number; y: number; w: number; h: number };
type Gesture = { kind: "move" | "size" | "pan"; id: string; px: number; py: number; from: Box };
type Added = { pieces: Piece[]; failed: number; overLimit: number };

export const SNAPSHOT_RESERVE = 500_000; // room kept for the arranged-board image
export const bytesOf = (pieces: Piece[]) => pieces.reduce((t, p) => t + p.blob.size, 0);

export function release(p: Piece) {
  URL.revokeObjectURL(p.url);
  p.bitmap.close();
}

let serial = 0; // piece ids: crypto.randomUUID is missing outside https

async function toPieces(files: File[], have: Piece[], pan: { x: number; y: number }): Promise<Added> {
  const out: Added = { pieces: [], failed: 0, overLimit: 0 };
  let bytes = bytesOf(have) + SNAPSHOT_RESERVE;
  let z = Math.max(0, ...have.map((p) => p.z));
  for (const file of files) {
    if (have.length + out.pieces.length >= LIMIT.images) { out.overLimit++; continue; }
    const shrunk = await shrink(file).catch(() => null);
    if (!shrunk) { out.failed++; continue; }
    if (bytes + shrunk.blob.size > LIMIT.bytes) { shrunk.bitmap.close(); out.overLimit++; continue; }
    bytes += shrunk.blob.size;
    const n = have.length + out.pieces.length;
    const { blob, bitmap } = shrunk;
    out.pieces.push({
      id: `p${++serial}`, name: file.name, url: URL.createObjectURL(blob), blob, bitmap, z: ++z,
      x: 24 - pan.x + (n % 6) * 32, y: 24 - pan.y + (n % 6) * 32, w: 240, h: (240 * bitmap.height) / bitmap.width,
    });
  }
  return out;
}

function noteOf({ failed, overLimit }: Added, notImages: number) {
  return [
    overLimit && `Up to ${LIMIT.images} images, about 4 MB in all: ${overLimit} not added.`,
    failed && `${failed} could not be read (try JPG or PNG).`,
    notImages && `${notImages} not an image.`,
  ].filter(Boolean).join(" ");
}

type Props = {
  pieces: Piece[];
  setPieces: (f: (p: Piece[]) => Piece[]) => void;
  busy: boolean; // owned by the form: true while images are added or the form is sending; the board is locked
  setBusy: (b: boolean) => void;
};

export function Moodboard({ pieces, setPieces, busy, setBusy }: Props) {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [note, setNote] = useState("");
  const gesture = useRef<Gesture | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(pieces);
  useEffect(() => { latest.current = pieces; }, [pieces]);
  useEffect(() => () => latest.current.forEach(release), []); // free memory when the page goes

  const adding = useRef(false); // set at once, so two drops in one tick cannot both pass

  const add = async (files: File[]) => {
    if (busy || adding.current) return setNote("Still adding the last images…");
    const images = files.filter((f) => f.type.startsWith("image/"));
    adding.current = true;
    setBusy(true);
    try {
      const added = await toPieces(images, latest.current, pan);
      setPieces((p) => [...p, ...added.pieces]);
      setNote(noteOf(added, files.length - images.length));
    } catch {
      setNote("Could not add those images. Try JPG or PNG.");
    } finally {
      adding.current = false;
      setBusy(false);
    }
  };

  const remove = (id: string) => {
    if (busy) return; // the snapshot may be drawing these bitmaps right now
    pieces.filter((x) => x.id === id).forEach(release);
    setPieces((p) => p.filter((x) => x.id !== id));
  };

  const begin = (e: PointerEvent, kind: Gesture["kind"], id = "") => {
    e.stopPropagation();
    const piece = pieces.find((p) => p.id === id);
    const from = piece ? { x: piece.x, y: piece.y, w: piece.w, h: piece.h } : { ...pan, w: 0, h: 0 };
    gesture.current = { kind, id, px: e.clientX, py: e.clientY, from };
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const top = Math.max(0, ...pieces.map((p) => p.z)) + 1;
    if (piece) setPieces((p) => p.map((x) => (x.id === id ? { ...x, z: top } : x)));
  };

  const drag = (e: PointerEvent) => {
    const g = gesture.current;
    if (!g) return;
    const [dx, dy] = [e.clientX - g.px, e.clientY - g.py];
    if (g.kind === "pan") return setPan({ x: g.from.x + dx, y: g.from.y + dy });
    const w = Math.max(60, g.from.w + dx);
    const box = g.kind === "move" ? { x: g.from.x + dx, y: g.from.y + dy } : { w, h: w * (g.from.h / g.from.w) };
    setPieces((p) => p.map((x) => (x.id === g.id ? { ...x, ...box } : x)));
  };

  const end = () => { gesture.current = null; };

  return (
    <div className={css.field}>
      <span className="label muted">References · optional</span>
      <div
        className={css.board}
        onPointerDown={(e) => begin(e, "pan")}
        onPointerMove={drag}
        onPointerUp={end}
        onPointerCancel={end}
        onLostPointerCapture={end}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); add([...e.dataTransfer.files]); }}
      >
        <div className={css.plane} style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}>
          {pieces.map((p) => (
            <div key={p.id} className={css.piece} style={{ left: p.x, top: p.y, width: p.w, height: p.h, zIndex: p.z }}
              onPointerDown={(e) => begin(e, "move", p.id)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.url} alt={p.name} draggable={false} />
              <button type="button" className={css.remove} aria-label={`Remove ${p.name}`}
                onPointerDown={(e) => e.stopPropagation()} onClick={() => remove(p.id)}>×</button>
              <span className={css.handle} onPointerDown={(e) => begin(e, "size", p.id)} />
            </div>
          ))}
        </div>
        {pieces.length === 0 && <p className={css.empty}>{busy ? "Adding…" : "Drop images anywhere. Drag to arrange, corner to resize, drag the board to move around."}</p>}
        <button type="button" className={css.add} onPointerDown={(e) => e.stopPropagation()} onClick={() => input.current?.click()}>
          {busy ? "Adding…" : "+ Add images"}
        </button>
      </div>
      <input ref={input} type="file" accept="image/*" multiple hidden
        onChange={(e) => { add([...(e.target.files ?? [])]); e.target.value = ""; }} />
      {note && <span className={css.hint}>{note}</span>}
    </div>
  );
}
