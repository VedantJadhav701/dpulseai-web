import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://dpulsai.com"),
  title: "DPULSE AI · Physical AI Robots, Built End to End",
  description:
    "DPULSE AI is an AI startup from India building physical AI robots, AI solutions, and digital systems for government.",
  keywords: ["Physical AI", "Robotics", "Gen AI", "Agentic AI", "Dpulse AI", "AI Startup India", "Government AI"],
  openGraph: {
    title: "DPULSE AI · Physical AI Robots, Built End to End",
    description: "Physical AI robots, AI solutions and government systems — built in India.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased bg-white text-[#071330] selection:bg-[#6ea8ff] selection:text-[#071330]`}
      >
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
