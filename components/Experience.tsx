"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Briefcase,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

gsap.registerPlugin(ScrollTrigger);

const RECRUITER_STATS = [
  {
    value: "3+ Years",
    label: "Production Experience",
    sub: "Sumanas Technologies (2023 – Present)",
    icon: Briefcase,
  },
  {
    value: "6+ Platforms",
    label: "Shipped End-to-End",
    sub: "Healthcare, Compliance, Photo, CMS",
    icon: Layers,
  },
  {
    value: "10+ / Sprint",
    label: "Features Delivered",
    sub: "5+ bugs resolved per Agile sprint",
    icon: Zap,
  },
  {
    value: "2 Junior Devs",
    label: "Mentored & Led",
    sub: "Task breakdown, PR reviews & React patterns",
    icon: Users,
  },
];

const EXPERIENCE_HIGHLIGHTS = [
  "Shipped 4 production platforms end to end (React.js, Next.js, Vue.js, Node.js/Express, Laravel, MongoDB/MySQL).",
  "Cut front-end bundle size by ~35% and raised Lighthouse performance from 62 to 90+ via code splitting & memoization.",
  "Managed server state with Redux Toolkit & React Query, cutting redundant API calls by ~40%.",
  "Optimised MySQL schemas and server-side pagination/filtering for enterprise dashboards handling 10,000+ records.",
  "Designed secured REST APIs (JWT/OAuth, API keys, RBAC) documented with OpenAPI/Swagger.",
  "Set up GitHub Actions CI/CD pipelines and increased test coverage with TestCafe, Vitest, and React Testing Library.",
  "Led a project end-to-end with 2 junior developers: task breakdown, code reviews, and React mentoring.",
  "Delivered 10+ features and resolved 5+ bugs per Agile/Scrum sprint.",
];

const AI_WORKFLOW_POINTS = [
  "Cursor & Claude daily for scaffolding, refactoring, and tests (~30–40% faster routine tasks).",
  "Every AI change passes line-by-line review, ESLint/TS checks, unit/E2E tests, and peer PR review.",
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-stat-card]", {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-stats-grid]",
            start: "top 85%",
            once: true,
          },
        });

        if (railRef.current && listRef.current) {
          gsap.fromTo(
            railRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: listRef.current,
                start: "top 80%",
                end: "bottom 65%",
                scrub: true,
              },
            }
          );
        }

        gsap.from("[data-exp-item]", {
          x: -14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 82%",
            once: true,
          },
        });

        gsap.from("[data-ai-card]", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "[data-ai-card]",
            start: "top 85%",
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
      id="experience"
      className="py-20 px-4 sm:px-6 lg:px-8 border-b border-border"
    >
      <div className="max-w-[1360px] mx-auto space-y-12">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            Experience & Impact
          </h2>
          <p className="text-muted text-base">
            End-to-end product engineering, API security, database tuning, and
            team leadership.
          </p>
        </div>

        {/* 4-Stat Recruiter Bento */}
        <div
          data-stats-grid
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {RECRUITER_STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <SpotlightCard
                key={stat.label}
                data-stat-card
                className="p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-2xl font-bold text-ink">
                    {stat.value}
                  </span>
                  <span className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-sm font-medium text-ink">{stat.label}</p>
                <p className="text-xs text-muted mt-1">{stat.sub}</p>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <SpotlightCard className="lg:col-span-8 p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-5 border-b border-border">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink">
                    Full-Stack Developer
                  </h3>
                  <p className="text-accent text-sm font-medium mt-0.5">
                    Sumanas Technologies
                  </p>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-canvas border border-border text-muted w-fit">
                  2023 – Present
                </span>
              </div>

              <div className="relative pl-5">
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-border rounded-full overflow-hidden"
                >
                  <div
                    ref={railRef}
                    className="w-full h-full bg-accent origin-top"
                  />
                </div>

                <ul ref={listRef} className="space-y-3.5">
                  {EXPERIENCE_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      data-exp-item
                      className="flex items-start gap-3 text-sm sm:text-base text-muted leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            data-ai-card
            className="lg:col-span-4 lg:sticky lg:top-24 p-6"
          >
            <div className="space-y-5">
              <div className="pb-4 border-b border-border flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">
                    AI-Assisted Development
                  </h3>
                  <p className="font-mono text-xs text-accent mt-1">
                    ~30–40% faster routine delivery
                  </p>
                </div>
                <span className="p-2 rounded-lg bg-accent/10 text-accent shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>

              <ul className="space-y-4">
                {AI_WORKFLOW_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-muted leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-border">
                <div className="flex items-center gap-1.5 text-xs text-ink font-medium mb-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>Production Verification Gates</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Line-by-line review",
                    "ESLint / TypeScript",
                    "Unit & E2E tests",
                    "Peer PR review",
                  ].map((gate) => (
                    <span
                      key={gate}
                      className="font-mono text-xs px-2.5 py-1 rounded bg-canvas border border-border text-ink"
                    >
                      {gate}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
