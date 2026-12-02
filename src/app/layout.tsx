import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { JsonLd, organizationJsonLd } from "@/components/seo/JsonLd";

// Clean grotesque for UI and headings
const interTight = Inter_Tight({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

// Elegant serif used for italic accent words in headlines
const instrumentSerif = Instrument_Serif({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

// Only the production build (dpulsai.com, on Netlify) may be indexed. Preview copies (e.g. Vercel) are noindex,
// so Google doesn't see duplicate sites competing with the real one.
const isPreviewHost = Boolean(process.env.VERCEL);

export const metadata: Metadata = {
  metadataBase: new URL("https://dpulsai.com"),
  title: {
    default: "DPULSE AI — Physical AI, Robotics & AI Solutions | Pune, India",
    template: "%s | DPULSE AI",
  },
  description:
    "DPULSE AI is an AI startup from Pune, India building physical AI robots, custom AI solutions (RAG, Gen AI, agentic AI) and digital systems for government. AI in 11 Indian languages.",
  applicationName: "DPULSE AI",
  keywords: [
    "DPULSE AI",
    "Dpulse AI",
    "dpulsai",
    "Physical AI",
    "robotics company India",
    "agricultural robot",
    "AI startup Pune",
    "custom RAG solutions",
    "agentic AI",
    "government AI solutions India",
    "Indian language AI",
  ],
  alternates: { canonical: "/" },
  // Optional Search Console HTML-tag verification (set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION on the host)
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: isPreviewHost ? { index: false, follow: false } : { index: true, follow: true },
  openGraph: {
    siteName: "DPULSE AI",
    title: "DPULSE AI — Physical AI, Robotics & AI Solutions",
    description: "Robots, AI solutions and government systems — built in Pune, India.",
    url: "https://dpulsai.com",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "DPULSE AI — Physical AI, Robotics & AI Solutions",
    description: "Robots, AI solutions and government systems — built in Pune, India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased bg-white text-[#071330] selection:bg-[#6ea8ff] selection:text-[#071330]`}
      >
        <JsonLd data={organizationJsonLd} />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
