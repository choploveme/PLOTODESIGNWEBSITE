"use client";
/**
 * [INPUT]: profile from content
 * [OUTPUT]: <Header> fixed nav with local clock, difference blend
 * [POS]: ui, rendered once by page.tsx above all sections
 * [PROTOCOL]: update this header when the shape changes
 */
import { useEffect, useState } from "react";
import { profile } from "../content";

function useClock(timeZone: string) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit" });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

export function Header() {
  const time = useClock(profile.timeZone);
  return (
    <header className="header label">
      <a href="#top">{profile.name}</a>
      <nav className="header__nav">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <span className="header__clock">
        {profile.base}, {time}
      </span>
    </header>
  );
}
