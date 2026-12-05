"use client";
/**
 * [INPUT]: WorkItem from lib/gallery
 * [OUTPUT]: <Index> right-hand list of titles that scrolls with progress
 * [POS]: ui/work right column; active title solid, neighbours fade by distance
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import type { CSSProperties } from "react";
import type { WorkItem } from "../../lib/gallery";

// Opacity falls off with distance from the active row, floor 0.2.
const fade = (d: number) => 1 - Math.min(Math.abs(d), 1) * 0.8;

export function Index({ items, progress, onPick }: {
  items: WorkItem[]; progress: number; onPick: (index: number) => void;
}) {
  const active = Math.round(progress);
  return (
    <ol className="index" style={{ "--p": progress } as CSSProperties}>
      {items.map((work, i) => (
        <li
          key={work.slug}
          className={i === active ? "index__item is-active" : "index__item"}
          style={{ opacity: fade(i - progress) }}
        >
          <button onClick={() => onPick(i)}>
            <span className="index__category">{work.tags.join(" / ")}</span>
            <span className="index__title">{work.title}</span>
            <span className="index__rule">—</span>
            <span className="index__desc">{work.desc || "Description coming soon"}</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
