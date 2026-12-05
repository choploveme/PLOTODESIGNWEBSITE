/**
 * [INPUT]: next/font/google (Instrument Serif, Space Grotesk, Inter), globals.css
 * [OUTPUT]: RootLayout, metadata
 * [POS]: app root layout; font roles map design.md (Glyphius / BT Grotesk / Bolton) to free fonts
 * [PROTOCOL]: update this header when the shape changes
 */
import type { Metadata } from "next";
import { Instrument_Serif, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({ variable: "--font-display", weight: "400", subsets: ["latin"] });
const label = Space_Grotesk({ variable: "--font-label", subsets: ["latin"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PLOTO — AICG Creative Direction, NYC",
  description: "Custom AI Photography | Fashion Visual Direction",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${label.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
