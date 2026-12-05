/**
 * [INPUT]: profile from content, Frame from lib/gallery, FrameView, contact/ContactForm
 * [OUTPUT]: <Hero>, <About>, <Contact> sections
 * [POS]: ui, server components placed around <Work> by page.tsx; <Contact> hosts the client ContactForm
 * [PROTOCOL]: update this header when the shape changes
 */
import { profile } from "../content";
import type { Frame } from "../lib/gallery";
import { FrameView } from "./Frame";
import { ContactForm } from "./contact/ContactForm";

export function Hero({ count }: { count: number }) {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true" />
      <h1 className="hero__mark">{profile.name}</h1>
      <div className="hero__meta label">
        {profile.roles.map((r) => <span key={r}>{r}</span>)}
        <span className="muted">Based in {profile.base}</span>
        <span className="muted">{String(count).padStart(2, "0")} works · Scroll</span>
      </div>
    </section>
  );
}

export function About({ portrait }: { portrait: Frame[] }) {
  return (
    <section id="about" className="section about reveal">
      <h2 className="label muted">About PLOTO</h2>
      <div className="about__body">
        <p className="about__intro">PLOTO is a creative studio for fashion, working across image, film and visual identity. We make campaigns, editorials, fashion films and brand worlds for fashion, beauty and lifestyle brands.</p>
        <div className="about__services">
          <h3 className="label muted">What we make</h3>
          <ul>
            <li><span>Campaign</span><p>Concept, casting, hero images and campaign film.</p></li>
            <li><span>Fashion Film &amp; Motion</span><p>Brand films, collection films, short-form video for social.</p></li>
            <li><span>Editorial &amp; Lookbook</span><p>The collection story, told in stills and motion.</p></li>
            <li><span>Brand World Building</span><p>Brand DNA, visual language, color and material systems, creative direction.</p></li>
            <li><span>AI Model Library</span><p>A recurring cast of digital models made for your brand, consistent across every image and every film.</p></li>
          </ul>
        </div>
      </div>
      <div className="about__portrait">
        {portrait.map((frame, i) => <FrameView key={i} frame={frame} alt={profile.name} />)}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section contact reveal">
      <h2 className="label muted">Let’s Work Together</h2>
      <a className="contact__email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="contact__links label">
        {profile.links.map((l) => (
          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
        ))}
      </div>
      <ContactForm />
      <footer className="label muted">© {new Date().getFullYear()} {profile.name}</footer>
    </section>
  );
}
