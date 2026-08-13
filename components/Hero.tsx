"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ChevronDown, Star } from "lucide-react";

const easeOut = [0.16, 1, 0.3, 1] as const;

const line1 = "Decentralised Intelligence.".split(" ");
const line2 = "Centralised Impact.".split(" ");

const wordVariants = {
  hidden: { y: "100%" },
  visible: {
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

const trustLogos = ["A", "B", "C", "D", "E"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ minHeight: "700px", maxHeight: "1200px" }}
    >
      {/* Layer 1: Base gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #050507 0%, #0a0b10 50%, #0f111a 100%)",
        }}
      />

      {/* Layer 2: Noise */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Layer 3: Hexagon wireframe grid, slow rotating */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-40">
        <svg
          className="h-[140%] w-[140%]"
          viewBox="0 0 600 600"
          aria-hidden="true"
          style={{ animation: "spin 120s linear infinite" }}
        >
          <defs>
            <pattern id="hex" width="60" height="104" patternUnits="userSpaceOnUse" patternTransform="scale(0.8)">
              <path
                d="M30 0 L60 17 L60 52 L30 69 L0 52 L0 17 Z"
                fill="none"
                stroke="rgba(0,229,255,0.04)"
                strokeWidth="2"
              />
              <path
                d="M30 52 L60 69 L60 104 L30 121 L0 104 L0 69 Z"
                fill="none"
                stroke="rgba(0,229,255,0.04)"
                strokeWidth="2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)" />
        </svg>
      </div>

      {/* Layer 3: Floating orbs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-[8%] top-1/4 h-[300px] w-[300px] rounded-full"
          style={{
            background: "rgba(0,229,255,0.03)",
            filter: "blur(60px)",
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute right-[10%] top-1/3 h-[400px] w-[400px] rounded-full"
          style={{
            background: "rgba(168,85,247,0.03)",
            filter: "blur(70px)",
            animation: "float 8s ease-in-out infinite 2s",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/2 h-[200px] w-[200px] rounded-full"
          style={{
            background: "rgba(0,229,255,0.03)",
            filter: "blur(50px)",
            animation: "float 8s ease-in-out infinite 4s",
          }}
        />
      </div>

      {/* Layer 4: Radial glow behind text */}
      <div
        className="pointer-events-none absolute -z-10"
        style={{
          top: "40%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 600,
          height: 400,
          background:
            "radial-gradient(ellipse 600px 400px at 50% 40%, rgba(0,229,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="container-site relative mx-auto max-w-[900px] py-32 text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="inline-block rounded-full border border-border-default bg-surface-1 px-5 py-2 text-overline font-semibold uppercase tracking-[0.08em] text-cyan">
            Next-Generation Technology Partners
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="font-display font-bold leading-[1.05] tracking-[-0.02em] text-[40px] sm:text-[56px] lg:text-[80px]"
        >
          <span className="block overflow-hidden">
            <motion.span
              className="inline-flex flex-wrap"
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            >
              {line1.map((w, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="mr-[0.22em] text-text-primary"
                >
                  {w}
                </motion.span>
              ))}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="inline-flex flex-wrap gradient-text"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #00e5ff 0%, #a855f7 50%, #00e5ff 100%)",
                textShadow: "0 0 80px rgba(0,229,255,0.2)",
              }}
              variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
            >
              {line2.map((w, i) => (
                <motion.span key={i} variants={wordVariants} className="mr-[0.22em]">
                  {w}
                </motion.span>
              ))}
            </motion.span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="mx-auto mt-8 max-w-[640px] text-lg leading-relaxed text-text-secondary"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          We architect next-generation AI, Blockchain, and Cybersecurity solutions
          that transform industries, secure digital assets, and future-proof your
          competitive advantage.
        </motion.p>

        {/* CTA group */}
        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <a
            href="#services"
            className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-gradient-to-br from-cyan to-[#0891b2] px-9 text-base font-semibold text-void transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,0.3)]"
          >
            Explore Our Solutions
            <ArrowDownRight className="h-5 w-5 transition-transform duration-[400ms] group-hover:rotate-45" />
          </a>
          <a
            href="#detailed-services"
            className="inline-flex h-14 items-center rounded-full border-[1.5px] border-white/20 px-9 text-base font-medium text-text-primary transition-colors duration-300 hover:border-cyan hover:bg-cyan/5"
          >
            View Case Studies
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-16 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {trustLogos.map((l, i) => (
                <span
                  key={l}
                  className="grid h-8 w-8 place-items-center rounded-full border border-border-default bg-surface-2 text-xs font-bold text-text-tertiary"
                  style={{ zIndex: trustLogos.length - i }}
                >
                  {l}
                </span>
              ))}
            </div>
            <span className="text-sm font-medium text-text-tertiary">
              Trusted by 42+ Global Clients
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber text-amber" />
              ))}
            </div>
            <span className="text-sm font-medium text-text-tertiary">
              4.9/5 Client Rating
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <a href="#services" aria-label="Scroll down" className="block animate-bounce-slow text-text-tertiary">
          <ChevronDown className="h-6 w-6" />
        </a>
      </motion.div>
    </section>
  );
}