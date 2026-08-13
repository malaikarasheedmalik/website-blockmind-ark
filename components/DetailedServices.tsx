"use client";

import { motion } from "framer-motion";
import { ArrowRight, Rocket, type LucideIcon } from "lucide-react";

const easeOut = [0.16, 1, 0.3, 1] as const;

type TechTag = { icon: LucideIcon; label: string };
type ServiceRow = {
  num: string;
  eyebrow: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
  tags: TechTag[];
  cta: string;
  visual: "ai" | "blockchain" | "security";
};

const rows: ServiceRow[] = [
  {
    num: "01",
    eyebrow: "ARTIFICIAL INTELLIGENCE",
    title: "Intelligence That Evolves",
    description:
      "We build custom machine learning models, natural language processing systems, and computer vision solutions that don't just process data — they learn, adapt, and deliver measurable business outcomes. From predictive analytics to autonomous decision-making systems.",
    badge: "15+ AI Projects Deployed",
    badgeColor: "text-cyan",
    tags: [
      { icon: Rocket, label: "TensorFlow" },
      { icon: Rocket, label: "PyTorch" },
      { icon: Rocket, label: "OpenAI API" },
      { icon: Rocket, label: "HuggingFace" },
    ],
    cta: "Explore AI Solutions",
    visual: "ai",
  },
  {
    num: "02",
    eyebrow: "BLOCKCHAIN",
    title: "Trustless. Borderless. Limitless.",
    description:
      "From Ethereum smart contracts to cross-chain DeFi platforms, we architect decentralized solutions that eliminate intermediaries, reduce costs, and create transparent, immutable systems for finance, supply chain, and digital identity.",
    badge: "12+ Blockchain Solutions",
    badgeColor: "text-purple",
    tags: [
      { icon: Rocket, label: "Solidity" },
      { icon: Rocket, label: "Ethereum" },
      { icon: Rocket, label: "Web3.js" },
      { icon: Rocket, label: "IPFS" },
      { icon: Rocket, label: "Polygon" },
    ],
    cta: "Explore Blockchain",
    visual: "blockchain",
  },
  {
    num: "03",
    eyebrow: "CYBERSECURITY",
    title: "Fortress-Grade Protection",
    description:
      "In an era of evolving threats, we provide military-grade security audits, continuous penetration testing, and compliance frameworks (SOC 2, ISO 27001, GDPR) that protect your digital assets, customer data, and business reputation around the clock.",
    badge: "8+ Security Frameworks Deployed",
    badgeColor: "text-emerald",
    tags: [
      { icon: Rocket, label: "OWASP" },
      { icon: Rocket, label: "NIST" },
      { icon: Rocket, label: "Penetration Testing" },
      { icon: Rocket, label: "SIEM" },
      { icon: Rocket, label: "Compliance" },
    ],
    cta: "Explore Security",
    visual: "security",
  },
];

function Visual({ type }: { type: ServiceRow["visual"] }) {
  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-[32px] border border-border-default bg-surface-1 shadow-card lg:h-[420px]">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan/10 via-transparent to-purple/10" />

      {type === "ai" && (
        <svg viewBox="0 0 300 300" className="relative h-full w-full" aria-hidden="true">
          {[
            [60, 90, 150, 60],
            [150, 60, 240, 90],
            [60, 90, 150, 210],
            [240, 90, 150, 210],
            [60, 90, 240, 90],
            [150, 60, 150, 210],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 2 ? "rgba(168,85,247,0.35)" : "rgba(0,229,255,0.35)"}
              strokeWidth="1.5"
            />
          ))}
          {[
            [60, 90],
            [150, 60],
            [240, 90],
            [150, 210],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="10" fill="rgba(0,229,255,0.2)" stroke="#00e5ff" strokeWidth="1.5" />
          ))}
          <circle cx="150" cy="150" r="12" fill="rgba(168,85,247,0.3)" stroke="#a855f7" strokeWidth="1.5" />
        </svg>
      )}

      {type === "blockchain" && (
        <svg viewBox="0 0 300 300" className="relative h-full w-full" aria-hidden="true">
          {[
            [50, 70, 150, 70],
            [50, 150, 150, 150],
            [50, 230, 150, 230],
            [150, 70, 250, 150],
            [150, 150, 250, 230],
            [150, 70, 250, 70],
          ].map(([x1, y1, x2, y2], i) => (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(168,85,247,0.35)"
              strokeWidth="1.5"
            />
          ))}
          {[70, 150, 230].map((y, i) => (
            <g key={i} style={{ animation: `spin 60s linear infinite` }}>
              <rect
                x="55"
                y={y - 20}
                width="95"
                height="40"
                rx="8"
                fill="rgba(168,85,247,0.15)"
                stroke="rgba(168,85,247,0.5)"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
      )}

      {type === "security" && (
        <svg viewBox="0 0 300 300" className="relative h-full w-full" aria-hidden="true">
          <path
            d="M150 40 L240 80 V150 C240 205 200 240 150 260 C100 240 60 205 60 150 V80 Z"
            fill="rgba(16,185,129,0.08)"
            stroke="rgba(16,185,129,0.5)"
            strokeWidth="2.5"
          />
          <circle cx="150" cy="150" r="32" fill="none" stroke="#10b981" strokeWidth="2" opacity="0.8" />
          <circle cx="150" cy="150" r="55" fill="none" stroke="#10b981" strokeWidth="1" opacity="0.3" />
          <circle cx="150" cy="150" r="80" fill="none" stroke="#10b981" strokeWidth="1" opacity="0.15" />
          <path d="M150 128 L150 160 M150 160 L168 174" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

export default function DetailedServices() {
  return (
    <section id="detailed-services" className="section-pad bg-void">
      <div className="container-site">
        <div className="mx-auto mb-16 max-w-2xl text-center lg:mx-0 lg:text-left">
          <motion.p
            className="eyebrow mb-4"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            What We Build
          </motion.p>
          <motion.h2
            className="font-display text-3xl font-bold leading-tight text-text-primary sm:text-4xl lg:text-[40px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.1, ease: easeOut }}
          >
            Services Architected for Scale
          </motion.h2>
          <motion.p
            className="mt-4 text-lg leading-relaxed text-text-secondary"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
          >
            Every solution is engineered with precision, security, and future growth in mind.
          </motion.p>
        </div>

        <div className="flex flex-col gap-[120px]">
          {rows.map((row, i) => {
            const reversed = i % 2 === 1;
            return (
              <div
                key={row.eyebrow}
                className="grid items-center gap-10 lg:grid-cols-[45%_55%] lg:gap-16"
              >
                {/* Visual */}
                <motion.div
                  className={reversed ? "lg:order-2" : ""}
                  initial={{ opacity: 0, x: reversed ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1, ease: easeOut }}
                >
                  <Visual type={row.visual} />
                </motion.div>

                {/* Content */}
                <motion.div
                  className={reversed ? "lg:order-1" : ""}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
                >
                  <p className="eyebrow mb-4">
                    {row.num} / {row.eyebrow}
                  </p>
                  <h3 className="font-display text-3xl font-semibold leading-[1.2] text-text-primary sm:text-[40px]">
                    {row.title}
                  </h3>
                  <p className="mt-6 text-lg leading-relaxed text-text-secondary">
                    {row.description}
                  </p>

                  <span className="mt-8 inline-block rounded-full bg-surface-2 px-5 py-2.5 text-sm font-semibold">
                    <span className={row.badgeColor}>{row.badge}</span>
                  </span>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {row.tags.map((t) => (
                      <span
                        key={t.label}
                        className="inline-flex items-center gap-2 rounded-md border border-border-default bg-surface-2 px-4 py-2 text-sm text-text-secondary transition-colors duration-300 hover:border-cyan hover:text-text-primary"
                      >
                        <t.icon className="h-4 w-4 text-cyan" />
                        {t.label}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="group mt-8 inline-flex items-center gap-2 text-base font-semibold text-cyan"
                  >
                    {row.cta}
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="ml-2 h-0.5 w-0 bg-cyan transition-all duration-300 group-hover:w-full" />
                  </a>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}