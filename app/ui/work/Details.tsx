"use client";
/**
 * [INPUT]: WorkItem from lib/gallery
 * [OUTPUT]: <Details> left meta fields, <Counter> big index numeral, <Swatch> accent chip
 * [POS]: ui/work fixed furniture around the deck; re-keyed per work so each swap blurs in
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import type { WorkItem } from "../../lib/gallery";

const pad = (n: number) => String(n).padStart(2, "0");

function imageCount(work: WorkItem) {
  const real = work.frames.filter((f) => "src" in f).length;
  return real ? pad(real) : "";
}

export function Details({ work }: { work: WorkItem }) {
  const fields: [string, string][] = [
    ["Tags", work.tags.join(" / ")],
    ["Posted on", work.sources.join(" / ")],
    ["Images", imageCount(work)],
  ];
  return (
    <dl className="details swap" key={work.slug}>
      {fields.map(([name, value]) => (
        <div key={name} className="details__row">
          <dt className="muted">{name}</dt>
          <dd>{name === "Posted on" && work.sourceUrl ? <a href={work.sourceUrl} target="_blank" rel="noreferrer">{value} ↗</a> : value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Counter({ index, total }: { index: number; total: number }) {
  return (
    <div className="counter">
      <span className="counter__label muted">Selected work</span>
      <span className="numeral swap" key={index}>{pad(index)}</span>
      <span className="counter__total muted">/{pad(total)}</span>
    </div>
  );
}

export function Swatch({ work }: { work: WorkItem }) {
  return <div className="swatch swap" key={work.slug} aria-label="Main image color">{work.palette.map((color) => <span key={color} style={{ background: color }} title={color} />)}</div>;
}
