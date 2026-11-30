import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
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
  description: "DPULSE AI is a physical AI startup building complete robots — hardware, robotics brain, and on-device AI — for agriculture, industry, and the enterprise.",
  keywords: ["Physical AI", "Robotics Brain", "VLA", "VLM", "Dpulse AI", "Autonomous Agriculture", "Agricultural Robots", "Robotics Startup India"],
  openGraph: {
    title: "DPULSE AI · Physical AI Robots, Built End to End",
    description: "Full-stack physical AI robots: hardware, VLA models, and an autonomous robotics brain.",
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
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-white text-[#141312] selection:bg-[#b8f25c] selection:text-[#0b0d0c]`}>
        {children}
      </body>
    </html>
  );
}
