import React from "react";
import { Cog, Eye, Gauge, BatteryCharging, Brain, Route, ShieldCheck, Zap } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const body = [
  { icon: Eye, title: "Sensing", text: "Stereo cameras, depth and IMU fused into one view of the world." },
  { icon: Cog, title: "Actuation", text: "Arms, grippers and drive systems designed for real field work." },
  { icon: BatteryCharging, title: "Power & chassis", text: "Rugged platforms built for farms, factories and warehouses." },
  { icon: Gauge, title: "Edge compute", text: "On-board processors so the robot never waits on the cloud." },
];

const brain = [
  { icon: Brain, title: "VLA models", text: "Vision-language-action models that turn what the robot sees into what it does." },
  { icon: Route, title: "Skill routing", text: "Work Chips pick the right skill for each task, step by step." },
  { icon: Zap, title: "Real-time control", text: "Low-latency inference that keeps the control loop on the device." },
  { icon: ShieldCheck, title: "Safety layer", text: "Spatial safety checks before every movement near people." },
];

function Column({ label, items }: { label: string; items: typeof body }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#b8f25c]">{label}</p>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title}>
            <Icon className="w-5 h-5 text-white/80" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">{title}</h3>
            <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BodyBrain() {
  return (
    <section className="bg-[#0b0d0c] py-24 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          dark
          eyebrow="Full-stack robotics"
          title={<>One robot. <span className="text-[#b8f25c]">Body + Brain.</span></>}
          intro="Most companies build either the machine or the AI. We build both, which means the hardware is designed for the model and the model is trained for the hardware."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1fr] items-stretch">
          <Column label="The body" items={body} />
          <div className="flex lg:flex-col items-center justify-center gap-3 py-2">
            <span className="h-px w-12 lg:h-12 lg:w-px bg-white/20" />
            <span className="w-11 h-11 rounded-full bg-[#b8f25c] text-[#0b0d0c] font-display text-2xl font-bold flex items-center justify-center">+</span>
            <span className="h-px w-12 lg:h-12 lg:w-px bg-white/20" />
          </div>
          <Column label="The brain" items={brain} />
        </div>
      </div>
    </section>
  );
}
