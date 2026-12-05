"use client";
/**
 * [INPUT]: Category from content, WorkItem from lib/gallery, useScrollProgress, Deck, Index, Details, Lightbox
 * [OUTPUT]: <Work> scroll-driven work index with category filter
 * [POS]: ui/work entry, rendered by page.tsx; a tall section whose sticky stage swaps works as you scroll
 * [PROTOCOL]: update this header when the shape changes, then check ui/work siblings
 */
import { CSSProperties, useCallback, useRef, useState } from "react";
import type { Category } from "../../content";
import type { WorkItem } from "../../lib/gallery";
import { Deck } from "./Deck";
import { Counter, Details, Swatch } from "./Details";
import { Index } from "./Index";
import { Lightbox } from "./Lightbox";
import { useScrollProgress } from "./useScrollProgress";

type Filter = Category | "All";

const pad = (n: number) => String(n).padStart(2, "0");

function FilterBar({ items, categories, active, onPick }: {
  items: WorkItem[]; categories: readonly Category[]; active: Filter; onPick: (f: Filter) => void;
}) {
  const count = (f: Filter) => (f === "All" ? items.length : items.filter((w) => w.tags.includes(f)).length);
  const options = (["All", ...categories] as Filter[]).filter((f) => count(f) > 0);
  return (
    <div className="filter label">
      {options.map((f) => (
        <button key={f} className={f === active ? "is-active" : ""} onClick={() => onPick(f)}>
          {f}<sup>{pad(count(f))}</sup>
        </button>
      ))}
    </div>
  );
}

export function Work({ items, categories }: { items: WorkItem[]; categories: readonly Category[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const shown = filter === "All" ? items : items.filter((w) => w.tags.includes(filter));

  const ref = useRef<HTMLElement>(null);
  const { progress, goTo } = useScrollProgress(ref, shown.length - 1);
  const active = Math.min(Math.round(progress), shown.length - 1);
  const close = useCallback(() => setOpen(null), []);

  const pick = (f: Filter) => {
    setFilter(f);
    goTo(0);
  };

  return (
    <section id="work" ref={ref} className="work" style={{ "--count": shown.length } as CSSProperties}>
      <div className="work__stage">
        <FilterBar items={items} categories={categories} active={filter} onPick={pick} />
        <Details work={shown[active]} />
        <Counter index={active + 1} total={shown.length} />
        <Deck items={shown} progress={progress} onOpen={setOpen} />
        <Index items={shown} progress={progress} onPick={goTo} />
        <Swatch work={shown[active]} />
        <span className="work__hint muted">Scroll · Click image to view the set</span>
      </div>
      {open && <Lightbox work={open} onClose={close} />}
    </section>
  );
}
