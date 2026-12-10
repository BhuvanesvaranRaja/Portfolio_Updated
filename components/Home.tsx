"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  Database,
  FileText,
  Gauge,
  Network,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import {
  SiExpress,
  SiGithubactions,
  SiLaravel,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
  SiVuedotjs,
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  domain: string;
  summary: string;
  techniques: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "lighthouse",
    label: "Lighthouse Score",
    value: "62 → 90+",
    domain: "Front-End Performance",
    summary:
      "Raised production Lighthouse performance from 62 to 90+ while cutting front-end bundle size by ~35%.",
    techniques: [
      "Route-level code splitting",
      "Lazy loading & image optimisation",
      "React.memo, useMemo, useCallback",
    ],
    icon: Gauge,
  },
  {
    id: "api",
    label: "Redundant API Calls",
    value: "-40%",
    domain: "State & Network Layer",
    summary:
      "Integrated REST APIs with centralised error handling, loading states, and retries using Redux Toolkit and React Query.",
    techniques: [
      "Server-state caching",
      "Optimistic UI updates",
      "Centralised retry & error boundaries",
    ],
    icon: Network,
  },
  {
    id: "records",
    label: "Enterprise Dashboards",
    value: "10,000+",
    domain: "Database & Query Tuning",
    summary:
      "Designed relational schemas and optimised MySQL queries with server-side pagination and filtering for data-heavy views.",
    techniques: [
      "Server-side pagination & filtering",
      "MySQL query optimisation",
      "Prisma & Mongoose schema management",
    ],
    icon: Database,
  },
  {
    id: "mcp",
    label: "Scoped AI Tooling",
    value: "RBAC + MCP",
    domain: "LLM & MCP Integration",
    summary:
      "Built an MCP server with LLM APIs exposing permission-scoped tools so AI actions respect staff and admin roles.",
    techniques: [
      "JWT / OAuth & API keys",
      "Role-based tool scoping",
      "OpenAPI / Swagger documentation",
    ],
    icon: Bot,
  },
];

const MARQUEE_STACK: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: "React.js", icon: SiReact },
  { label: "Next.js", icon: SiNextdotjs },
  { label: "Vue.js", icon: SiVuedotjs },
  { label: "TypeScript", icon: SiTypescript },
  { label: "Node.js", icon: SiNodedotjs },
  { label: "Express.js", icon: SiExpress },
  { label: "Laravel", icon: SiLaravel },
  { label: "MongoDB", icon: SiMongodb },
  { label: "MySQL", icon: SiMysql },
  { label: "Prisma", icon: SiPrisma },
  { label: "Mongoose", icon: SiMongoose },
  { label: "Redux Toolkit", icon: SiRedux },
  { label: "React Query", icon: SiReactquery },
  { label: "Tailwind CSS", icon: SiTailwindcss },
  { label: "OpenAPI / Swagger", icon: SiSwagger },
  { label: "MCP & LLM APIs", icon: Bot },
  { label: "GitHub Actions CI/CD", icon: SiGithubactions },
  { label: "TestCafe & Vitest", icon: SiVitest },
];

export default function Home() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("bhuvioffcl07@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:bhuvioffcl07@gmail.com";
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-reveal]", {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (gridRef.current && sectionRef.current) {
          gsap.to(gridRef.current, {
            y: 70,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-12 border-b border-border"
    >
      {/* Atmospheric crimson radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-3xl opacity-20 dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgb(var(--color-accent)) 0%, transparent 70%)",
        }}
      />

      {/* Architectural coordinate grid with scroll parallax */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(var(--color-border)) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--color-border)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-12 items-center pb-16">
        <div className="lg:col-span-6 space-y-6">
          <div
            data-hero-reveal
            className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-ink px-3.5 py-1.5 rounded-full border border-border bg-surface/90 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span>Immediate joiner · Coimbatore, Tamil Nadu</span>
          </div>

          <div className="space-y-3">
            <h1
              data-hero-reveal
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.05]"
            >
              Bhuvanesvaran R
            </h1>
            <div data-hero-reveal className="flex items-center gap-3">
              <span className="h-0.5 w-8 bg-accent rounded-full" aria-hidden="true" />
              <p className="font-display text-xl sm:text-2xl text-accent font-semibold">
                Full-Stack Developer
              </p>
            </div>
          </div>

          <p
            data-hero-reveal
            className="text-base sm:text-lg text-muted leading-relaxed max-w-[56ch]"
          >
            3+ years at <strong className="text-ink font-medium">Sumanas Technologies</strong>{" "}
            building React, Next.js, Vue.js, Node.js, and Laravel platforms end
            to end.
          </p>

          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="/assets/Bhuvaneshvaran_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>View Resume</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-surface text-ink text-sm font-medium hover:border-accent/60 transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-muted" aria-hidden="true" />
                  <span>bhuvioffcl07@gmail.com</span>
                </>
              )}
            </button>

            <a
              href="https://www.linkedin.com/in/bhuvanesvaranr007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-2.5 text-sm font-medium text-muted hover:text-accent transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div data-hero-reveal className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
          {/* 1. Lighthouse 62 -> 90+ with circular gauge */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="h-full flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-accent">Performance</span>
                <div className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  62 → 90+
                </div>
                <p className="text-xs text-muted">Lighthouse · -35% bundle</p>
              </div>
              <svg viewBox="0 0 48 48" className="w-12 h-12 shrink-0" aria-hidden="true">
                <circle
                  cx="24"
                  cy="24"
                  r="19"
                  fill="none"
                  stroke="rgb(var(--color-border))"
                  strokeWidth="3.5"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="19"
                  fill="none"
                  stroke="rgb(var(--color-accent))"
                  strokeWidth="3.5"
                  strokeDasharray="107 120"
                  strokeLinecap="round"
                  transform="rotate(-90 24 24)"
                />
                <text
                  x="24"
                  y="27.5"
                  textAnchor="middle"
                  fill="rgb(var(--color-ink))"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  90+
                </text>
              </svg>
            </div>
          </SpotlightCard>

          {/* 2. API Calls -40% */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="h-full flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-accent">API Cache</span>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    -40%
                  </div>
                  <p className="text-xs text-muted">Redundant API Calls</p>
                </div>
                <span className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0">
                  <Network className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-border overflow-hidden">
                <div className="h-full w-[60%] rounded-full bg-accent" />
              </div>
            </div>
          </SpotlightCard>

          {/* 3. Enterprise Dashboards 10,000+ */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="h-full flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-accent">Data Scale</span>
                <div className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  10,000+
                </div>
                <p className="text-xs text-muted">Enterprise Records</p>
              </div>
              <div className="flex items-end gap-1.5 h-10 shrink-0" aria-hidden="true">
                {[40, 65, 50, 85, 70, 100].map((h, i) => (
                  <span
                    key={i}
                    className="w-1.5 rounded-sm bg-accent/80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* 4. Scoped AI Tooling */}
          <SpotlightCard className="p-5 sm:p-6">
            <div className="h-full flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-accent">AI + Security</span>
                <div className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  RBAC + MCP
                </div>
                <p className="text-xs text-muted">Scoped LLM Tools</p>
              </div>
              <span className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0">
                <Bot className="w-5 h-5" aria-hidden="true" />
              </span>
            </div>
          </SpotlightCard>
        </div>
      </div>

      {/* Highlighted Infinite Tech Stack Marquee */}
      <div
        aria-label="Core technology stack"
        className="relative z-10 border-y border-accent/25 bg-surface/90 backdrop-blur-sm py-3.5 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-accent/[0.04]"
        />
        <div className="relative flex w-max animate-marquee">
          {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => {
            const Icon = item.icon;
            return (
              <span
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-2 mx-2 px-3.5 py-1.5 rounded-full bg-canvas/80 border border-border font-mono text-xs font-medium text-ink whitespace-nowrap"
              >
                <Icon className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
