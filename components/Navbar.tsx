"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hexagon, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Technologies", href: "#technologies" },
  { label: "Why Us", href: "#why-us" },
  { label: "Case Studies", href: "#detailed-services" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-30 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(10, 11, 16, 0.7)" : "rgba(10, 11, 16, 0)",
        borderColor: scrolled ? "rgba(255,255,255,0.06)" : "transparent",
      }}
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
    >
      <nav className="container-site flex h-[72px] items-center justify-between">
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-3" aria-label="Blockmind ARK home">
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan to-purple p-[1.5px]">
            <span className="grid h-full w-full place-items-center rounded-[7px] bg-space">
              <Hexagon className="h-4 w-4 text-cyan transition-shadow group-hover:drop-shadow-[0_0_8px_rgba(0,229,255,0.6)]" />
            </span>
          </span>
          <span className="font-display text-[22px] font-bold tracking-tight text-text-primary">
            BLOCKMIND<span className="text-cyan"> ARK</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-text-primary"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-center scale-x-0 bg-cyan transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden h-11 items-center rounded-full bg-transparent p-[1.5px] transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.02] hover:shadow-glow-cyan md:inline-flex"
          style={{
            backgroundImage: "linear-gradient(135deg, #00e5ff, #a855f7)",
          }}
        >
          <span className="inline-flex h-full items-center rounded-full bg-space px-7 text-sm font-semibold text-text-primary transition-colors duration-300 group-hover:bg-transparent">
            Start a Project
          </span>
        </a>

        {/* Mobile hamburger */}
        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-text-primary md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-md md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="fixed right-0 top-0 z-40 flex h-full w-[320px] flex-col bg-surface-1 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="flex h-[72px] items-center justify-between px-6">
                <span className="font-display text-lg font-bold text-text-primary">
                  BLOCKMIND<span className="text-cyan"> ARK</span>
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="text-text-primary"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <ul className="flex flex-col gap-6 px-6 pt-6">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="font-display text-[22px] font-semibold text-text-secondary transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto p-6">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-full bg-gradient-to-r from-cyan to-purple px-5 py-3.5 text-center text-sm font-semibold text-void"
                >
                  Start a Project
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}