"use client";

import {
  Hexagon,
  Atom,
  FileCode,
  Server,
  Code2,
  Boxes,
  Cloud,
  Container,
  Database,
  Palette,
  type LucideIcon,
} from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

type Tech = { name: string; category: string; icon: LucideIcon; color: string };

const techs: Tech[] = [
  { name: "Next.js", category: "Frontend", icon: Hexagon, color: "#ffffff" },
  { name: "React", category: "Frontend", icon: Atom, color: "#00e5ff" },
  { name: "TypeScript", category: "Language", icon: FileCode, color: "#60a5fa" },
  { name: "Node.js", category: "Backend", icon: Server, color: "#10b981" },
  { name: "Python", category: "AI/ML", icon: Code2, color: "#f59e0b" },
  { name: "TensorFlow", category: "AI/ML", icon: Boxes, color: "#f97316" },
  { name: "Ethereum", category: "Blockchain", icon: Hexagon, color: "#a855f7" },
  { name: "Solidity", category: "Blockchain", icon: Boxes, color: "#9ca3af" },
  { name: "AWS", category: "Cloud", icon: Cloud, color: "#f97316" },
  { name: "Docker", category: "DevOps", icon: Container, color: "#60a5fa" },
  { name: "PostgreSQL", category: "Database", icon: Database, color: "#60a5fa" },
  { name: "Tailwind", category: "Styling", icon: Palette, color: "#00e5ff" },
];

export default function TechStack() {
  return (
    <section id="technologies" className="section-pad bg-surface-1">
      <div className="container-site">
        <SectionHeader
          eyebrow="Our Arsenal"
          title="Technologies We Master"
          subtitle="We don't follow trends. We master the tools that drive real results."
        />

        <div className="mt-16 grid grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-6">
          {techs.map((tech, i) => (
            <Reveal key={tech.name} index={i % 6}>
              <div className="card-base group flex min-h-[120px] flex-col items-center justify-center gap-3 rounded-lg p-6 text-center transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:scale-[1.02] hover:border-border-hover hover:shadow-glow-cyan">
                <tech.icon
                  className="h-10 w-10 transition-all duration-300 group-hover:scale-115 group-hover:brightness-125"
                  strokeWidth={1.5}
                  style={{ color: tech.color }}
                />
                <span className="text-sm font-medium text-text-secondary transition-colors group-hover:text-text-primary">
                  {tech.name}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
                  {tech.category}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}