"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  const [activeId, setActiveId] = useState<string>(IMPACT_METRICS[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeMetric =
    IMPACT_METRICS.find((m) => m.id === activeId) ?? IMPACT_METRICS[0];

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

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center pb-16">
        <div className="lg:col-span-7 space-y-6">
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

        <div data-hero-reveal className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface/95 backdrop-blur-md overflow-hidden shadow-2xl shadow-black/25">
            <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-canvas/40">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent/80" aria-hidden="true" />
                <span className="text-xs font-medium text-ink">
                  Production Impact Deck
                </span>
              </div>
              <span className="font-mono text-[11px] text-accent">
                Verified Metrics
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Production impact metrics"
              className="grid grid-cols-2 border-b border-border bg-canvas/30"
            >
              {IMPACT_METRICS.map((metric) => {
                const isSelected = metric.id === activeMetric.id;
                const Icon = metric.icon;
                return (
                  <button
                    key={metric.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`panel-${metric.id}`}
                    id={`tab-${metric.id}`}
                    onClick={() => setActiveId(metric.id)}
                    className={`relative text-left px-4 py-3.5 transition-colors ${
                      isSelected
                        ? "bg-surface text-ink"
                        : "text-muted hover:text-ink hover:bg-surface/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-ink">
                        {metric.value}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          isSelected ? "text-accent" : "text-muted"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-xs text-muted mt-0.5 truncate">
                      {metric.label}
                    </div>
                    {isSelected && (
                      <motion.div
                        layoutId="impact-tab-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMetric.id}
                role="tabpanel"
                id={`panel-${activeMetric.id}`}
                aria-labelledby={`tab-${activeMetric.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="p-5 space-y-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-mono text-accent">
                    {activeMetric.domain}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    {activeMetric.value}
                  </span>
                </div>

                <p className="text-sm text-ink leading-relaxed">
                  {activeMetric.summary}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {activeMetric.techniques.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 text-xs text-muted"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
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
