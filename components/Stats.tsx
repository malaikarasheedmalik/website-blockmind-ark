"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Reveal from "./Reveal";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  sub: string;
};

const stats: Stat[] = [
  { value: 76, suffix: "+", label: "Projects Delivered", sub: "Across 12 countries" },
  { value: 42, suffix: "+", label: "Enterprise Clients", sub: "Fortune 500 to Startups" },
  { value: 3, suffix: "+", label: "Years of Excellence", sub: "Continuous innovation" },
  { value: 100, suffix: "%", label: "Client Retention", sub: "Long-term partnerships" },
];

function Counter({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);
  const [showSuffix, setShowSuffix] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const duration = 2500;
    let start = 0;
    let raf: number;

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * stat.value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setShowSuffix(true);
      }
    };
    setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, index * 200);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value, index]);

  return (
    <div ref={ref} className="relative px-2 text-center">
      <div className="font-display font-bold leading-none tracking-[-0.02em] text-[48px] lg:text-[72px]"
        style={{
          backgroundImage: "linear-gradient(180deg, #00e5ff, #0891b2)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          textShadow: "0 0 40px rgba(0,229,255,0.15)",
        }}
      >
        {display}
        {showSuffix && (
          <motion.span
            className="text-[32px] lg:text-[48px]"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {stat.suffix}
          </motion.span>
        )}
      </div>
      <div className="mt-3 font-display text-[22px] font-semibold leading-[1.35] text-text-primary">
        {stat.label}
      </div>
      <div className="mt-1 text-sm font-medium text-text-tertiary">{stat.sub}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-pad relative">
      <div className="container-site">
        <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[32px] border border-border-default bg-surface-1 p-8 lg:p-16">
          {/* Radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 400px 300px at 50% 50%, rgba(0,229,255,0.05) 0%, transparent 70%)",
            }}
          />
          {/* Grid pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} index={i} className="relative">
                <Counter stat={stat} index={i} />
                {i < stats.length - 1 && (
                  <span
                    className="absolute right-0 top-1/2 hidden h-20 w-px -translate-y-1/2 lg:block"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent, rgba(255,255,255,0.1), transparent)",
                    }}
                  />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}