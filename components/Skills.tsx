"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Bot,
  Code2,
  Cpu,
  Database,
  Gauge,
  KeyRound,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";
import {
  SiAnthropic,
  SiAxios,
  SiBootstrap,
  SiCss,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGooglechrome,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiLighthouse,
  SiMongodb,
  SiMongoose,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRedux,
  SiStrapi,
  SiSwagger,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVitest,
  SiVuedotjs,
} from "react-icons/si";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SkillGroup {
  category: string;
  items: SkillItem[];
  icon: React.ComponentType<{ className?: string }>;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      { label: "React.js", icon: SiReact },
      { label: "Next.js", icon: SiNextdotjs },
      { label: "Vue.js", icon: SiVuedotjs },
      { label: "JavaScript (ES6+)", icon: SiJavascript },
      { label: "TypeScript", icon: SiTypescript },
      { label: "HTML5", icon: SiHtml5 },
      { label: "CSS3", icon: SiCss },
      { label: "Redux / Redux Toolkit", icon: SiRedux },
      { label: "React Query", icon: SiReactquery },
      { label: "Axios", icon: SiAxios },
      { label: "Tailwind CSS", icon: SiTailwindcss },
      { label: "Material UI", icon: SiMui },
      { label: "Bootstrap", icon: SiBootstrap },
    ],
  },
  {
    category: "Backend & APIs",
    icon: Server,
    items: [
      { label: "Node.js", icon: SiNodedotjs },
      { label: "Express.js", icon: SiExpress },
      { label: "REST API design & integration", icon: Server },
      { label: "Backend business logic", icon: Cpu },
      { label: "OpenAPI / Swagger", icon: SiSwagger },
      { label: "JWT, OAuth & API keys", icon: KeyRound },
      { label: "Role-Based Access Control", icon: ShieldCheck },
      { label: "Laravel (PHP)", icon: SiLaravel },
    ],
  },
  {
    category: "Databases",
    icon: Database,
    items: [
      { label: "SQL", icon: Database },
      { label: "MySQL", icon: SiMysql },
      { label: "MongoDB", icon: SiMongodb },
      { label: "Relational schema design", icon: Layers },
      { label: "Query optimisation", icon: Zap },
      { label: "Pagination & caching", icon: Database },
      { label: "Prisma", icon: SiPrisma },
      { label: "Mongoose", icon: SiMongoose },
    ],
  },
  {
    category: "Production & Quality",
    icon: ShieldCheck,
    items: [
      { label: "Production deployment & debugging", icon: Wrench },
      { label: "GitHub Actions (CI/CD)", icon: SiGithubactions },
      { label: "Git", icon: SiGit },
      { label: "Agile / Scrum", icon: Layers },
      { label: "Code reviews", icon: Code2 },
      { label: "TestCafe", icon: Terminal },
      { label: "Vitest", icon: SiVitest },
      { label: "React Testing Library", icon: SiTestinglibrary },
      { label: "Chrome DevTools", icon: SiGooglechrome },
      { label: "React Profiler", icon: SiReact },
    ],
  },
  {
    category: "Performance",
    icon: Gauge,
    items: [
      { label: "Code splitting", icon: Layers },
      { label: "Lazy loading", icon: Zap },
      { label: "Memoization (React.memo, useMemo, useCallback)", icon: SiReact },
      { label: "Bundle optimisation", icon: Gauge },
      { label: "SSR", icon: SiNextdotjs },
      { label: "Lighthouse", icon: SiLighthouse },
    ],
  },
  {
    category: "AI & Dev Tools",
    icon: Bot,
    items: [
      { label: "LLM API integration", icon: Bot },
      { label: "MCP server development", icon: Terminal },
      { label: "Cursor", icon: Code2 },
      { label: "Claude (AI-assisted development)", icon: SiAnthropic },
      { label: "Strapi CMS", icon: SiStrapi },
    ],
  },
];

const CATEGORIES = ["All", ...SKILL_GROUPS.map((g) => g.category)];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);

  const visibleGroups =
    selectedCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selectedCategory);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-skill-card]", {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-skills-grid]",
            start: "top 84%",
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border"
    >
      <div className="max-w-[1360px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              Technical Skills
            </h2>
            <p className="text-muted text-base">
              Core stack across front-end architecture, REST APIs, databases,
              testing, performance, and AI tooling.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    active
                      ? "text-white"
                      : "text-muted hover:text-ink border border-border bg-surface"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      className="absolute inset-0 rounded-md bg-accent"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          data-skills-grid
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {visibleGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <SpotlightCard
                key={group.category}
                data-skill-card
                className="p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="p-1.5 rounded-md bg-accent/10 text-accent">
                        <GroupIcon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {group.items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1.5 rounded bg-canvas border border-border text-muted hover:text-ink hover:border-accent/50 transition-colors"
                        >
                          <ItemIcon
                            className="w-3.5 h-3.5 text-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
