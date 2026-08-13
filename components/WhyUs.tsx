"use client";

import {
  Zap,
  Lock,
  Headphones,
  TrendingUp,
  Cpu,
  Globe,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  metric: string;
  accent: string;
  iconColor: string;
};

const features: Feature[] = [
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    description:
      "Agile methodology with dedicated squads ensuring rapid iteration without compromising enterprise-grade quality standards.",
    metric: "3-6 Months Average",
    accent: "from-cyan",
    iconColor: "text-cyan",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Bank-grade security protocols, end-to-end encryption, and compliance standards integrated from day one of development.",
    metric: "100% Security Score",
    accent: "from-emerald",
    iconColor: "text-emerald",
  },
  {
    icon: Headphones,
    title: "24/7 Expert Support",
    description:
      "Round-the-clock technical support with dedicated account managers and sub-15-minute response times for critical issues.",
    metric: "24/7 Availability",
    accent: "from-purple",
    iconColor: "text-purple",
  },
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    description:
      "Consistent delivery excellence with measurable ROI, transparent reporting, and success metrics tied to business outcomes.",
    metric: "100% Success Rate",
    accent: "from-cyan",
    iconColor: "text-cyan",
  },
  {
    icon: Cpu,
    title: "AI-Powered Solutions",
    description:
      "Next-generation artificial intelligence integrated into every solution, driving intelligent automation and predictive insights.",
    metric: "95% Accuracy Rate",
    accent: "from-purple",
    iconColor: "text-purple",
  },
  {
    icon: Globe,
    title: "Blockchain Expertise",
    description:
      "Deep expertise in DeFi architecture, smart contract optimization, and decentralized application development at scale.",
    metric: "$500K+ TVL Managed",
    accent: "from-emerald",
    iconColor: "text-emerald",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-space">
      <div className="container-site">
        <SectionHeader
          eyebrow="The Blockmind Difference"
          title="Why Industry Leaders Choose Us"
          subtitle="We don't just deliver projects. We deliver transformation."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} index={i % 3}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border-default bg-surface-1 p-9 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1.5 hover:border-border-hover hover:shadow-elevated">
                {/* Hover gradient overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan/[0.02] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Corner accent */}
                <span
                  className={`absolute right-0 top-0 h-[2px] bg-gradient-to-l ${f.accent} to-transparent w-0 transition-all duration-500 group-hover:w-16`}
                />
                <span
                  className={`absolute right-0 top-0 h-0 w-[2px] bg-gradient-to-b ${f.accent} to-transparent transition-all duration-500 group-hover:h-16`}
                />

                <div className="grid h-14 w-14 place-items-center rounded-lg bg-surface-2 transition-colors duration-500 group-hover:bg-cyan/10">
                  <f.icon className={`h-8 w-8 ${f.iconColor}`} strokeWidth={1.5} />
                </div>
                <h3 className="mt-6 font-display text-[22px] font-semibold leading-[1.35] text-text-primary">
                  {f.title}
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-text-secondary">
                  {f.description}
                </p>
                <span className="pill mt-8 self-start bg-surface-2 text-sm font-medium">
                  <span className={`${f.iconColor}`}>{f.metric}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}