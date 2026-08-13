"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

const easeOut = [0.16, 1, 0.3, 1] as const;

const particles = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 2.7 + 5) % 100}%`,
  size: 3 + (i % 4),
  duration: 10 + (i % 10),
  delay: (i % 12) * 1.4,
  glow: i % 3 === 0,
}));

export default function CtaBanner() {
  return (
    <section className="section-pad relative">
      <div className="container-site">
        <div className="relative mx-auto overflow-hidden rounded-[32px] border border-border-default p-12 text-center lg:p-24" style={{ paddingTop: 100, paddingBottom: 100 }}>
          {/* Base gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, #0a0b10 0%, #0f172a 50%, #1a103c 100%)",
            }}
          />
          {/* Tilted grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              transform: "perspective(600px) rotateX(55deg) scale(1.5)",
              transformOrigin: "center",
            }}
          />
          {/* Pulsing radial orb */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: "rgba(0,229,255,0.06)",
              filter: "blur(60px)",
              animation: "pulseOrb 8s ease-in-out infinite",
            }}
          />
          {/* Floating particles */}
          {particles.map((p, i) => (
            <span
              key={i}
              className="pointer-events-none absolute bottom-0 rounded-full"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                background: "rgba(0,229,255,0.3)",
                boxShadow: p.glow ? "0 0 8px rgba(0,229,255,0.6)" : undefined,
                animation: `rise ${p.duration}s linear ${p.delay}s infinite`,
              }}
            />
          ))}

          <div className="relative mx-auto max-w-[640px]">
            <motion.h2
              className="font-display text-3xl font-bold leading-tight text-text-primary sm:text-4xl lg:text-[56px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
            >
              Ready to Transform Your Business?
            </motion.h2>
            <motion.p
              className="mx-auto mt-6 max-w-[640px] text-lg leading-relaxed text-text-secondary"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Let&apos;s architect your next breakthrough. Schedule a free consultation
              with our technology strategists and discover how AI, blockchain, and
              cybersecurity can become your competitive advantage.
            </motion.p>
            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.6, ease: easeOut }}
            >
              <a
                href="#contact"
                className="group inline-flex h-16 items-center gap-3 rounded-full bg-text-primary px-11 text-lg font-semibold text-void transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 hover:shadow-[0_0_60px_rgba(255,255,255,0.2)]"
              >
                <Calendar className="h-5 w-5" />
                Schedule Free Consultation
              </a>
            </motion.div>
            <motion.p
              className="mt-4 text-sm font-medium text-text-tertiary"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              No commitment required. Response within 24 hours.
            </motion.p>
          </div>

          <style jsx>{`
            @keyframes pulseOrb {
              0%, 100% { transform: translate(-50%, -50%) scale(1); }
              50% { transform: translate(-50%, -50%) scale(1.1); }
            }
            @keyframes rise {
              0% { transform: translateY(0); opacity: 0; }
              10% { opacity: 1; }
              90% { opacity: 0.8; }
              100% { transform: translateY(-600px); opacity: 0; }
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}