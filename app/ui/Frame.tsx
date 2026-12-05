/**
 * [INPUT]: Frame type from lib/gallery
 * [OUTPUT]: <FrameView> one gallery cell, image or dashed placeholder
 * [POS]: ui leaf shared by Work and Sections
 * [PROTOCOL]: update this header when the shape changes
 */
import type { Frame } from "../lib/gallery";

export function FrameView({ frame, alt }: { frame: Frame; alt: string }) {
  if ("src" in frame) {
    // Plain <img>: sizes are unknown until the owner drops files in.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="frame" src={frame.src} alt={alt} loading="lazy" />;
  }
  return (
    <div className="frame frame--empty">
      <span className="label muted">{frame.placeholder}</span>
    </div>
  );
}
