import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local builds go to .next-preview; Vercel only looks for the default .next.
  distDir: process.env.VERCEL ? ".next" : ".next-preview",
  // There was briefly a /quote page; old links land on Contact.
  redirects: async () => [{ source: "/quote", destination: "/#contact", permanent: true }],
};

export default nextConfig;
