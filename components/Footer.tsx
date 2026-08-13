"use client";

import { useState } from "react";
import {
  Hexagon,
  Twitter,
  Linkedin,
  Github,
  MessageCircle,
} from "lucide-react";

const serviceLinks = [
  "Artificial Intelligence",
  "Blockchain Development",
  "Cybersecurity",
  "Full-Stack Development",
  "Cloud Architecture",
];

const companyLinks = ["About Us", "Our Team", "Blog", "Contact"];

const socials = [
  { icon: Twitter, label: "Twitter/X", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: MessageCircle, label: "Discord", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <footer id="contact" className="border-t border-border-default bg-void">
      <div className="container-site grid grid-cols-1 gap-12 py-20 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr]">
        {/* Brand */}
        <div>
          <a href="#home" className="group flex items-center gap-3" aria-label="Blockmind ARK home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan to-purple p-[1.5px]">
              <span className="grid h-full w-full place-items-center rounded-[7px] bg-void">
                <Hexagon className="h-4 w-4 text-cyan" />
              </span>
            </span>
            <span className="font-display text-[22px] font-bold text-text-primary">
              BLOCKMIND<span className="text-cyan"> ARK</span>
            </span>
          </a>
          <p className="mt-4 max-w-[280px] text-[16px] leading-relaxed text-text-secondary">
            Architecting the decentralized future with intelligence, security, and precision.
          </p>
          <div className="mt-8 flex gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-surface-2 text-text-secondary transition-all duration-300 hover:scale-110 hover:bg-surface-3 hover:text-cyan"
              >
                <s.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-6 font-display text-[22px] font-semibold text-text-primary">
            Services
          </h4>
          <ul>
            {serviceLinks.map((l) => (
              <li key={l}>
                <a
                  href="#services"
                  className="mb-3.5 inline-block text-[16px] text-text-secondary transition-all duration-200 hover:translate-x-1 hover:text-text-primary"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="mb-6 font-display text-[22px] font-semibold text-text-primary">
            Company
          </h4>
          <ul>
            {companyLinks.map((l) => (
              <li key={l} className="mb-3.5">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[16px] text-text-secondary transition-all duration-200 hover:translate-x-1 hover:text-text-primary"
                >
                  {l}
                  {l === "Our Team" && (
                    <span className="pill bg-emerald/10 px-2 py-0.5 text-xs font-medium text-emerald">
                      Hiring
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-6 font-display text-[22px] font-semibold text-text-primary">
            Get in Touch
          </h4>
          <a
            href="mailto:hello@blockmindark.com"
            className="text-lg text-cyan underline-offset-4 hover:underline"
          >
            hello@blockmindark.com
          </a>
          <p className="mt-2 text-[16px] text-text-secondary">+1 (555) 123-4567</p>
          <p className="mt-1 text-sm font-medium text-text-tertiary">
            San Francisco, CA • Dubai, UAE • London, UK
          </p>

          <div className="mt-8">
            <p className="mb-3 text-sm font-medium text-text-tertiary">Stay Updated</p>
            {subscribed ? (
              <p className="text-sm text-cyan">Thanks for subscribing!</p>
            ) : (
              <form
                onSubmit={onSubscribe}
                className="flex items-center gap-2 rounded-full border border-border-default bg-surface-2 p-1.5 focus-within:border-cyan"
                style={{ transition: "box-shadow 0.2s" }}
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address"
                  className="h-9 flex-1 rounded-full bg-transparent px-4 text-sm text-text-primary outline-none placeholder:text-text-tertiary"
                />
                <button
                  type="submit"
                  className="h-9 rounded-full bg-cyan px-5 text-sm font-semibold text-void transition-opacity hover:opacity-90"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border-default">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
          <p className="text-sm font-medium text-text-tertiary">
            © 2026 Blockmind Ark. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm font-medium text-text-tertiary transition-colors hover:text-text-secondary">
              Privacy Policy
            </a>
            <span className="text-text-tertiary">•</span>
            <a href="#" className="text-sm font-medium text-text-tertiary transition-colors hover:text-text-secondary">
              Terms of Service
            </a>
            <span className="text-text-tertiary">•</span>
            <a href="#" className="text-sm font-medium text-text-tertiary transition-colors hover:text-text-secondary">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}