/**
 * [INPUT]: browser canvas APIs
 * [OUTPUT]: shrink(file) -> { blob, bitmap }, snapshot(pieces, budget) -> Blob | null, Placed, LIMIT
 * [POS]: ui/contact browser-only image helpers; keeps every upload under the host's request limit (Vercel: 4.5 MB)
 * [PROTOCOL]: update this header when the shape changes
 */

// Everything sent in one request stays under this many bytes.
export const LIMIT = { bytes: 4_000_000, images: 12, edge: 1600 };

const jpeg = (canvas: HTMLCanvasElement, quality = 0.82) =>
  new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode failed"))), "image/jpeg", quality));

function canvasOf(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w);
  canvas.height = Math.round(h);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { canvas, ctx };
}

// Longest edge down to LIMIT.edge, re-encoded as JPEG.
export async function shrink(file: File): Promise<{ blob: Blob; bitmap: ImageBitmap }> {
  const bitmap = await createImageBitmap(file);
  const k = Math.min(1, LIMIT.edge / Math.max(bitmap.width, bitmap.height));
  const { canvas, ctx } = canvasOf(bitmap.width * k, bitmap.height * k);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  try {
    return { blob: await jpeg(canvas), bitmap };
  } catch (err) {
    bitmap.close();
    throw err;
  }
}

export type Placed = { bitmap: ImageBitmap; x: number; y: number; w: number; h: number; z: number };

// The board as arranged, cropped to its pieces, longest edge at most 1600 px.
// Lower quality until it fits `budget` bytes; null if it never does (the originals still go).
export async function snapshot(pieces: Placed[], budget: number): Promise<Blob | null> {
  if (pieces.length === 0) return null;
  const canvas = drawBoard([...pieces].sort((a, b) => a.z - b.z));
  for (const quality of [0.78, 0.6, 0.45]) {
    const blob = await jpeg(canvas, quality).catch(() => null);
    if (blob && blob.size <= budget) return blob;
  }
  return null;
}

function drawBoard(pieces: Placed[]) {
  const left = Math.min(...pieces.map((p) => p.x));
  const top = Math.min(...pieces.map((p) => p.y));
  const w = Math.max(...pieces.map((p) => p.x + p.w)) - left;
  const h = Math.max(...pieces.map((p) => p.y + p.h)) - top;
  const k = Math.min(1, LIMIT.edge / Math.max(w, h));
  const { canvas, ctx } = canvasOf(w * k, h * k);
  for (const p of pieces) ctx.drawImage(p.bitmap, (p.x - left) * k, (p.y - top) * k, p.w * k, p.h * k);
  return canvas;
}
