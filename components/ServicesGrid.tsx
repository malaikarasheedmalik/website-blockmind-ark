"use client";

import { Brain, Blocks, ShieldCheck, Code2, type LucideIcon } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: { label: string; accent?: string }[];
};

const services: Service[] = [
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Intelligent automation, predictive analytics, and custom ML models that transform raw data into strategic business intelligence.",
    highlights: [
      { label: "95% Accuracy", accent: "text-cyan" },
      { label: "Real-time Processing" },
      { label: "Scalable Models" },
    ],
  },
  {
    icon: Blocks,
    title: "Blockchain Solutions",
    description:
      "Decentralized architectures, smart contracts, and DeFi platforms built for security, transparency, and limitless scalability.",
    highlights: [
      { label: "Smart Contracts", accent: "text-purple" },
      { label: "DeFi Platforms" },
      { label: "Zero Downtime" },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Enterprise-grade threat protection, penetration testing, and compliance-ready security architecture for your digital assets.",
    highlights: [
      { label: "Penetration Testing", accent: "text-emerald" },
      { label: "24/7 Monitoring" },
      { label: "Compliance Ready" },
    ],
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Modern web and mobile applications built with cutting-edge frameworks, cloud-native architecture, and pixel-perfect design.",
    highlights: [
      { label: "React / Next.js" },
      { label: "Mobile Native" },
      { label: "Cloud Native" },
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className="section-pad relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      <div className="container-site">
        <SectionHeader
          eyebrow="Our Expertise"
          title="Solutions That Redefine Possibilities"
          subtitle="From intelligent automation to decentralized infrastructure, we deliver end-to-end technology solutions."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} index={i}>
              <div className="card-base group relative flex h-full flex-col rounded-[24px] p-10 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2 hover:border-border-hover hover:shadow-glow-cyan">
                <div className="mb-8 grid h-20 w-20 place-items-center rounded-lg bg-surface-2 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:rotate-5 group-hover:scale-110">
                  <service.icon className="h-12 w-12 text-cyan" strokeWidth={1.5} />
                </div>
                <h3 className="mb-4 font-display text-[22px] font-semibold leading-[1.35] text-text-primary">
                  {service.title}
                </h3>
                <p className="mb-8 text-[16px] leading-relaxed text-text-secondary">
                  {service.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {service.highlights.map((h) => (
                    <span
                      key={h.label}
                      className="pill bg-surface-2 text-text-secondary"
                      style={{ color: h.accent ? undefined : undefined }}
                    >
                      <span className={h.accent ?? "text-text-secondary"}>{h.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}