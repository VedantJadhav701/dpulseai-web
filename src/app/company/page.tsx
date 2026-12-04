import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import { Footer } from "@/components/Footer";
import { careersData } from "@/data/siteData";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us — AI & Robotics Startup in Pune",
  description: "DPULSE AI is an AI and robotics startup from Pune, India. Our vision, mission, internships and contact details.",
  alternates: { canonical: "/company" },
};

export default function CompanyPage() {
  const { email, phone, address } = siteConfig;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageHero
          label="About us"
          headline={<>An AI startup <span className="font-accent italic font-normal text-[#1f4fd1]">from India.</span></>}
        />

        {/* About */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#071330]">About us</h2>
            <div data-reveal className="space-y-5 text-xl text-[#51607a] leading-relaxed">
              <p>
                {siteConfig.legalName} is based in Pune. We build physical AI robots — the hardware and the AI brain
                that drives them — alongside practical AI products for organisations and government.
              </p>
              <p>
                Our AI works in {siteConfig.languages} Indian languages, so the people using it can work in the language they
                know best.
              </p>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="pb-16 sm:pb-24">
          <div data-reveal-stagger className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-5 md:grid-cols-2">
            {[
              { label: "Vision", text: siteConfig.vision },
              { label: "Mission", text: siteConfig.mission },
            ].map((v) => (
              <div key={v.label} className="noise relative overflow-hidden rounded-2xl bg-[#071330] text-white p-8 sm:p-10">
                <div aria-hidden className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(110,168,255,0.3),transparent_65%)]" />
                <p className="relative z-10 label !text-[#9cc2ff]">{v.label}</p>
                <p className="relative z-10 mt-5 text-xl sm:text-2xl leading-snug tracking-[-0.02em]">{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Careers */}
        <section id="careers" className="scroll-mt-20 py-16 sm:py-24 bg-[#f5f7fc]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#071330]">Internships</h2>
            <p className="mt-3 text-[#51607a]">We&apos;re hiring interns. Send your CV and a link to your work to apply.</p>
            <ul data-reveal-stagger className="mt-10 divide-y divide-[#e3e8f2] border-y border-[#e3e8f2]">
              {careersData.map((job) => (
                <li key={job.title}>
                  <a
                    href={`mailto:${email.general}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-5"
                  >
                    <div>
                      <h3 className="text-xl font-medium tracking-[-0.02em] text-[#071330] group-hover:text-[#1f4fd1] transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-[#51607a]">
                        {job.department} · {job.location} · {job.type}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1f4fd1]">
                      Apply <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <h2 className="text-4xl sm:text-5xl font-medium tracking-[-0.035em] text-[#071330]">Contact</h2>
            <div>
              <ul className="space-y-4 text-[#071330]">
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-[#1f4fd1]" />
                  <a href={`mailto:${email.general}`} className="hover:text-[#1f4fd1] break-all">{email.general}</a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 mt-0.5 text-[#1f4fd1]" />
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-[#1f4fd1]">{phone}</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-[#1f4fd1]" />
                  <span>
                    {address.street}, {address.city} {address.postalCode}, {address.state}, {address.country}
                  </span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="mt-8 btn btn-dark"
              >
                Send us a message <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
