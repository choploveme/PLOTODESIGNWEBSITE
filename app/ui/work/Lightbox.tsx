"use client";
/**
 * [INPUT]: WorkItem from lib/gallery, FrameView
 * [OUTPUT]: <Lightbox> full-screen horizontal gallery of one work's merged image set
 * [POS]: ui/work overlay opened from a Deck card; Esc or Close dismisses
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { WorkItem } from "../../lib/gallery";
import { FrameView } from "../Frame";

const pad = (n: number) => String(n).padStart(2, "0");

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
}

export function Lightbox({ work, onClose }: { work: WorkItem; onClose: () => void }) {
  useEscape(onClose);
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={work.title}>
      <div className="lightbox__bar label">
        <span>{work.title}{work.sourceUrl && <> · <a href={work.sourceUrl} target="_blank" rel="noreferrer">Instagram ↗</a></>}</span>
        <span className="muted">{work.tags.join(" / ")} · {pad(work.frames.length)} frames</span>
        <button type="button" aria-label="Close gallery" onClick={onClose}>Close ×</button>
      </div>
      <div className="gallery">
        {work.frames.map((frame, i) => (
          <FrameView key={i} frame={frame} alt={`${work.title} ${pad(i + 1)}`} />
        ))}
      </div>
    </div>,
    document.body
  );
}
