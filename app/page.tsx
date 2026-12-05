/**
 * [INPUT]: content (profile, works, categories), lib/gallery framesFor, ui/*
 * [OUTPUT]: default Home page
 * [POS]: app route "/", reads image folders on the server and hands frames to the UI
 * [PROTOCOL]: update this header when the shape changes
 */
import { categories, works } from "./content";
import { framesFor, paletteFor } from "./lib/gallery";
import { Header } from "./ui/Header";
import { About, Contact, Hero } from "./ui/Sections";
import { Work } from "./ui/work/Work";

export default function Home() {
  const items = works.map((w) => ({ ...w, frames: framesFor(w.slug, w.slots), palette: paletteFor(w.slug) }));
  return (
    <>
      <Header />
      <main>
        <Hero count={items.length} />
        <Work items={items} categories={categories} />
        <About portrait={framesFor("about", 1)} />
        <Contact />
      </main>
    </>
  );
}
