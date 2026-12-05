/**
 * [INPUT]: node fs / crypto, public/works/<slug>/ image files
 * [OUTPUT]: framesFor(slug, slots) -> Frame[], Frame and WorkItem types
 * [POS]: server-only helper for page.tsx; turns a folder into gallery frames
 * [PROTOCOL]: update this header when the shape changes
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Work } from "../content";
import palettes from "./palettes.json";

export function paletteFor(slug: string): string[] {
  return palettes[slug as keyof typeof palettes] || [];
}

const ROOT = path.join(process.cwd(), "public", "works");
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

// A frame is either a real image or a labelled empty box.
export type Frame = { src: string } | { placeholder: string };

function listImages(slug: string): string[] {
  const dir = path.join(ROOT, slug);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => IMAGE.test(f)).sort();
}

// Same bytes posted on two platforms -> keep the first one only.
function uniqueByContent(slug: string, files: string[]): string[] {
  const seen = new Set<string>();
  return files.filter((file) => {
    const bytes = fs.readFileSync(path.join(ROOT, slug, file));
    const hash = crypto.createHash("sha1").update(bytes).digest("hex");
    if (seen.has(hash)) return false;
    seen.add(hash);
    return true;
  });
}

const pad = (n: number) => String(n).padStart(2, "0");

export function framesFor(slug: string, slots: number): Frame[] {
  const files = uniqueByContent(slug, listImages(slug));
  if (files.length) return files.map((f) => ({ src: `/works/${slug}/${encodeURIComponent(f)}` }));
  return Array.from({ length: slots }, (_, i) => ({ placeholder: `public/works/${slug}/${pad(i + 1)}.jpg` }));
}

// A work plus its resolved frames, as handed to the client UI.
export type WorkItem = Work & { frames: Frame[]; palette: string[] };
