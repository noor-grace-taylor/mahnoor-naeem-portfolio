import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/lib/content";

const sans = Geist({ subsets: ["latin"], variable: "--nf-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--nf-mono" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--nf-display", weight: ["500", "600", "700"] });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--nf-serif", weight: "400", style: ["normal", "italic"] });

// Absolute base for social preview images (LinkedIn, WhatsApp, X).
// On Vercel this is the production domain; NEXT_PUBLIC_SITE_URL overrides it
// once a custom domain is connected.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.role}`,
  description:
    "Mahnoor Naeem builds private, on-premise generative AI: RAG engines, AI agents, WhatsApp & website chatbots, n8n automation and full-stack Django + React apps.",
  keywords: [
    "Mahnoor Naeem", "AI Engineer", "RAG", "AI agents", "chatbot developer", "Django developer",
    "React developer", "n8n automation", "Ollama", "Karachi", "Pakistan",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.intro,
    images: ["/og.png"],
    type: "website",
  },
  icons: { icon: "/icon.png" },
};

export const viewport: Viewport = { themeColor: "#faf9f6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${display.variable} ${serif.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
