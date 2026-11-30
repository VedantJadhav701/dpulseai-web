import React from "react";
import { SectionHeading } from "./SectionHeading";

const steps = [
  { n: "01", title: "Design", text: "We start from the job to be done, then design the hardware and the model around it." },
  { n: "02", title: "Prototype", text: "Build, test and iterate quickly in our lab — mechanics, electronics and AI together." },
  { n: "03", title: "Field trials", text: "Run the robot in real farms and facilities with partners, and learn from every hour." },
  { n: "04", title: "Deploy", text: "Ship robots that work reliably on-site, with on-device AI and ongoing skill updates." },
];

export function HowWeBuild() {
  return (
    <section className="bg-[#f4f4ef] py-24 sm:py-32 border-y border-black/[0.05]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="How we build"
          title="From idea to robot in the field."
          intro="We're an early-stage startup, and we build in the open with our partners. Here's how every robot moves from the drawing board to real work."
        />
        <ol className="mt-14 grid gap-px bg-black/[0.08] rounded-xl overflow-hidden md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="bg-[#f4f4ef] p-7">
              <span className="font-mono text-sm text-[#4a7c12]">{s.n}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#0b0d0c]">{s.title}</h3>
              <p className="mt-3 text-[15px] text-[#4b4f4c] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
