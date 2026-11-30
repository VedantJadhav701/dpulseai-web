"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, MapPin, Clock } from "lucide-react";

const CONTACT_EMAIL = "vedantjadhav1414@gmail.com";

export default function ContactClient() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success' | 'mailto' | 'error'>('idle');

  // Messages are delivered through Formspree when NEXT_PUBLIC_FORMSPREE_ID is set
  // (create a free form at formspree.io, then add the ID as an env variable on the host).
  // Without it, the visitor's email app opens with the message pre-filled, so no enquiry is lost.
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Formspree form ID (public, safe to commit). Override with NEXT_PUBLIC_FORMSPREE_ID if it changes.
    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "xzerlvvj";

    if (!formspreeId) {
      const name = `${data.get("firstName") ?? ""} ${data.get("lastName") ?? ""}`.trim();
      const body = [
        `Name: ${name}`,
        `Email: ${data.get("email") ?? ""}`,
        `Phone: ${data.get("phone") ?? ""}`,
        `Company: ${data.get("company") ?? ""}`,
        "",
        `${data.get("message") ?? ""}`,
      ].join("\n");
      const subject = `Website enquiry: ${data.get("subject") ?? "General"} (${name})`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setFormState('mailto');
      return;
    }

    setFormState('loading');
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      form.reset();
      setFormState('success');
    } catch {
      setFormState('error');
    }
  };

  return (
    <>
      <div className="pt-[100px]"></div>

      <section className="py-12 md:py-24 bg-cream px-6 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          
          {/* Form Side */}
          <motion.div className="lg:w-[60%]" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="section-label mb-8">GET IN TOUCH</div>
            <h1 className="font-serif text-4xl md:text-[52px] leading-tight text-text-black mb-10">
              Let&apos;s Build Something Powerful Together.
            </h1>

            {formState === 'success' || formState === 'mailto' ? (
              <div className="bg-white p-12 rounded-xl border border-gold/30 shadow-sm text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h3 className="font-serif text-[32px] text-text-black mb-4">{formState === 'success' ? 'Message Sent' : 'Almost Done'}</h3>
                <p className="font-sans text-text-mid text-[16px] mb-8">
                  {formState === 'success'
                    ? 'Thank you for contacting DPULSE AI. We will review your inquiry and respond within 24 hours.'
                    : <>Your email app has opened with your message ready — just press send. If it didn&apos;t open, email us at <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold font-bold hover:underline">{CONTACT_EMAIL}</a>.</>}
                </p>
                <button onClick={() => setFormState('idle')} className="text-gold font-bold hover:underline font-sans">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white text-[#111] [color-scheme:light] p-8 md:p-12 rounded-xl border border-gray-mid shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">First Name *</label>
                    <input required type="text" name="firstName" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans" />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Last Name *</label>
                    <input required type="text" name="lastName" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Email Address *</label>
                    <input required type="email" name="email" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans" />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Phone Number</label>
                    <input type="tel" name="phone" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Company</label>
                    <input type="text" name="company" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans" />
                  </div>
                  <div>
                    <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Subject *</label>
                    <select required name="subject" className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans bg-white">
                      <option className="bg-white text-[#111]" value="">Select a topic...</option>
                      <option className="bg-white text-[#111]" value="general">General Enterprise Inquiry</option>
                      <option className="bg-white text-[#111]" value="robotics-brain">Robotics Brain (VLM & VLA Development)</option>
                      <option className="bg-white text-[#111]" value="agriculture-ai">Agriculture Physical AI & Field Robotics</option>
                      <option className="bg-white text-[#111]" value="healthcare-bot">Healthcare Bot</option>
                      <option className="bg-white text-[#111]" value="erms">ERMS (Retirement Management System)</option>
                      <option className="bg-white text-[#111]" value="e-estimate">E-Estimate System</option>
                      <option className="bg-white text-[#111]" value="custom-software">Custom AI Software Development</option>
                      <option className="bg-white text-[#111]" value="partnership">Strategic Partnership Opportunity</option>
                      <option className="bg-white text-[#111]" value="careers">Careers & Research Internship</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-[13px] font-bold text-text-black mb-2">Message *</label>
                  <textarea required name="message" rows={6} minLength={20} className="w-full text-[#111] placeholder:text-gray-400 border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold font-sans resize-none" placeholder="How can we help you?"></textarea>
                </div>

                {formState === 'error' && (
                  <p className="font-sans text-[14px] text-red-600">Sorry, your message could not be sent. Please try again or email us at <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.</p>
                )}
                <button type="submit" disabled={formState === 'loading'} className="w-full bg-gold text-white font-rajdhani font-bold tracking-widest uppercase py-4 rounded hover:bg-gold-light transition-colors flex justify-center items-center mt-4">
                  {formState === 'loading' ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info Side */}
          <motion.div className="lg:w-[40%]" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="bg-white rounded-xl border border-gray-mid p-8 md:p-12 shadow-sm mb-8">
              <h3 className="font-serif text-[28px] text-text-black mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="font-sans font-bold text-[13px] text-text-muted uppercase tracking-wider mb-1">Email</div>
                    <a href="mailto:vedantjadhav1414@gmail.com" className="font-sans text-[16px] text-text-black hover:text-gold transition-colors font-medium block">vedantjadhav1414@gmail.com</a>
                    <a href="mailto:vedantjadhav1414@gmail.com" className="font-sans text-[14px] text-text-mid hover:text-gold transition-colors">vedantjadhav1414@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <div className="font-sans font-bold text-[13px] text-text-muted uppercase tracking-wider mb-1">Phone</div>
                    <a href="tel:+919175790779" className="font-sans text-[16px] text-text-black hover:text-gold transition-colors font-medium">+91 91 75 79 0779</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div className="font-sans font-bold text-[13px] text-text-muted uppercase tracking-wider mb-1">Headquarters</div>
                    <p className="font-sans text-[15px] text-text-black font-medium leading-relaxed">
                      DPULSE AI PRIVATE LIMITED<br />
                      SHUBHAM APT., FLAT NO.6 B, SR. NO. 23, BANER, Baner Gaon, Haveli, Pune- 411045, Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <div className="font-sans font-bold text-[13px] text-text-muted uppercase tracking-wider mb-1">Operating Hours</div>
                    <p className="font-sans text-[15px] text-text-black font-medium">Monday–Friday: 9:00 AM – 6:00 PM IST</p>
                  </div>
                </div>
              </div>

              <hr className="my-8 border-gray-mid" />
              
              <div className="space-y-4">
                <Link href="/applied-domains#robotics" className="block w-full text-center border border-[#1B5FA8] text-[#1B5FA8] font-sans font-bold py-3 rounded hover:bg-[#1B5FA8] hover:text-white transition-colors">
                  Robotics Brain (VLM/VLA) Inquiries →
                </Link>
                <Link href="/applied-domains#agriculture" className="block w-full text-center border border-[#1A7A6E] text-[#1A7A6E] font-sans font-bold py-3 rounded hover:bg-[#1A7A6E] hover:text-white transition-colors">
                  Agriculture Physical AI Inquiries →
                </Link>
                <Link href="/what-we-do#products" className="block w-full text-center border border-gold text-gold font-sans font-bold py-3 rounded hover:bg-gold hover:text-white transition-colors">
                  Healthcare Bot & Product Demos →
                </Link>
              </div>

              <hr className="my-8 border-gray-mid" />

              <a href="https://dpulseai.vercel.app/book-call" target="_blank" rel="noopener noreferrer" className="block w-full bg-black text-white text-center font-rajdhani font-bold tracking-widest uppercase py-4 rounded hover:bg-gold transition-colors">
                Book A Free Call
              </a>
            </div>

            <div className="text-center py-6 border-y border-gold/20">
              <p className="font-sans text-text-mid text-[14px]">Headquartered in India | Serving clients globally</p>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}
