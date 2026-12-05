"use client";
/**
 * [INPUT]: WorkItem from lib/gallery, FrameView
 * [OUTPUT]: <Deck> the flying stack of cover cards
 * [POS]: ui/work centre stage; each card's pose is a pure function of its distance to the scroll index
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import type { CSSProperties } from "react";
import type { WorkItem } from "../../lib/gallery";
import { FrameView } from "../Frame";

// ============================================================
//  Pose track. d = card index - scroll progress.
//  d < 0 : already seen, piles up top-right
//  d = 0 : centre stage
//  d > 0 : next up, waiting bottom-left
//  columns: d, x(vw), y(vh), rotate(deg), skewY(deg), scale, opacity
// ============================================================
const TRACK = [
  [-3, 30, -50, -5, -6, 0.7, 0],
  [-2, 26, -46, -5, -6, 0.75, 1],
  [-1, 17, -40, -6, -5, 0.85, 1],
  [0, 0, 0, 1, 0, 1, 1],
  [1, -14, 60, -4, 3, 1, 1],
  [2, -18, 95, -6, 3, 1, 0],
] as const;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function pose(d: number): number[] {
  const first = TRACK[0][0];
  const last = TRACK[TRACK.length - 1][0];
  const c = Math.min(Math.max(d, first), last);
  const i = Math.min(Math.floor(c - first), TRACK.length - 2);
  const [a, b] = [TRACK[i], TRACK[i + 1]];
  const t = c - a[0];
  return a.slice(1).map((v, k) => lerp(v, b[k + 1], t));
}

function cardStyle(d: number): CSSProperties {
  const [x, y, rotate, skew, scale, opacity] = pose(d);
  return {
    transform: `translate(-50%, -50%) translate(${x}vw, ${y}vh) rotate(${rotate}deg) skewY(${skew}deg) scale(${scale})`,
    opacity,
    zIndex: 50 + Math.round(d * 10),
  };
}

export function Deck({ items, progress, onOpen }: {
  items: WorkItem[]; progress: number; onOpen: (work: WorkItem) => void;
}) {
  return (
    <div className="deck">
      {items.map((work, i) => {
        const d = i - progress;
        return (
          <div key={work.slug} className={i === 0 ? "deck__arrival" : "deck__slot"}>
          <button
            className={work.slug === "google-street-style" ? "deck__card deck__card--google-street" : work.slug === "room-pets" ? "deck__card deck__card--room-pets" : work.slug === "elephant-in-the-office" ? "deck__card deck__card--elephant" : "deck__card"}
            style={cardStyle(d)}
            tabIndex={Math.abs(d) < 0.5 ? 0 : -1}
            aria-label={`Open ${work.title}`}
            onClick={() => onOpen(work)}
          >
            <FrameView frame={work.frames[0]} alt={work.title} />
          </button>
          </div>
        );
      })}
    </div>
  );
}
