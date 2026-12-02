import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/sections/Footer";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us — Request a Demo",
  description: "Contact DPULSE AI in Pune, India. Request a demo of our robots, AI solutions or government systems: info@dpulsai.com.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-cream">
      <Navbar />
      <ContactClient />
      <Footer />
    </main>
  );
}
